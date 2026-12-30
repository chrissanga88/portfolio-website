import { CfnOutput, Stack, type StackProps } from 'aws-cdk-lib'
import type { Construct } from 'constructs'
import type { Distribution } from 'aws-cdk-lib/aws-cloudfront'
import {
  OidcProviderNative,
  PolicyStatement,
  Role,
  WebIdentityPrincipal,
} from 'aws-cdk-lib/aws-iam'
import type { Bucket } from 'aws-cdk-lib/aws-s3'

const github = 'token.actions.githubusercontent.com'

interface DeployStackProps extends StackProps {
  readonly siteBucket: Bucket
  readonly distribution: Distribution
}

export class DeployStack extends Stack {
  constructor(scope: Construct, id: string, props: DeployStackProps) {
    super(scope, id, props)

    const provider = new OidcProviderNative(this, 'GitHubProvider', {
      url: `https://${github}`,
      clientIds: ['sts.amazonaws.com'],
    })

    const role = new Role(this, 'GitHubDeployRole', {
      description: 'Lets GitHub Actions deploy the site from main',
      assumedBy: new WebIdentityPrincipal(provider.oidcProviderArn, {
        StringEquals: {
          [`${github}:aud`]: 'sts.amazonaws.com',
          // GitHub adds the owner and repo IDs so a reused name can't match.
          [`${github}:sub`]:
            'repo:chrissanga88@138824054/portfolio-website@1506488889:ref:refs/heads/main',
        },
      }),
    })

    // cdk deploy works by assuming the roles that bootstrap created.
    role.addToPolicy(
      new PolicyStatement({
        actions: ['sts:AssumeRole'],
        resources: ['deploy', 'file-publishing', 'lookup'].map(
          (name) =>
            `arn:aws:iam::${this.account}:role/cdk-hnb659fds-${name}-role-${this.account}-${this.region}`,
        ),
      }),
    )
    props.siteBucket.grantReadWrite(role)
    props.distribution.grantCreateInvalidation(role)

    new CfnOutput(this, 'DeployRoleArn', { value: role.roleArn })
  }
}
