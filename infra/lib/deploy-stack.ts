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
// GitHub adds the owner and repo IDs so a reused name can't match.
const repo = 'repo:chrissanga88@138824054/portfolio-website@1506488889'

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

    const trust = (subject: string) =>
      new WebIdentityPrincipal(provider.oidcProviderArn, {
        StringEquals: {
          [`${github}:aud`]: 'sts.amazonaws.com',
          [`${github}:sub`]: subject,
        },
      })
    const assumeCdkRoles = (...names: string[]) =>
      new PolicyStatement({
        actions: ['sts:AssumeRole'],
        resources: names.map(
          (name) =>
            `arn:aws:iam::${this.account}:role/cdk-hnb659fds-${name}-role-${this.account}-${this.region}`,
        ),
      })

    const role = new Role(this, 'GitHubDeployRole', {
      description: 'Lets GitHub Actions deploy the site from main',
      assumedBy: trust(`${repo}:ref:refs/heads/main`),
    })

    // cdk deploy works by assuming the roles that bootstrap created.
    role.addToPolicy(assumeCdkRoles('deploy', 'file-publishing', 'lookup'))
    props.siteBucket.grantReadWrite(role)
    props.distribution.grantCreateInvalidation(role)

    // Pull requests run unreviewed code, so they only get CDK's read-only role.
    const diffRole = new Role(this, 'GitHubDiffRole', {
      description: 'Lets pull requests run cdk diff',
      assumedBy: trust(`${repo}:pull_request`),
    })
    diffRole.addToPolicy(assumeCdkRoles('lookup'))

    new CfnOutput(this, 'DeployRoleArn', { value: role.roleArn })
    new CfnOutput(this, 'DiffRoleArn', { value: diffRole.roleArn })
  }
}
