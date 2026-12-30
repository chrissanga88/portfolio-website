import { CfnOutput, Stack, type StackProps, RemovalPolicy } from 'aws-cdk-lib'
import type { Construct } from 'constructs'
import {
  Certificate,
  CertificateValidation,
} from 'aws-cdk-lib/aws-certificatemanager'
import { Distribution, ViewerProtocolPolicy } from 'aws-cdk-lib/aws-cloudfront'
import { S3BucketOrigin } from 'aws-cdk-lib/aws-cloudfront-origins'
import {
  AaaaRecord,
  ARecord,
  HostedZone,
  RecordTarget,
} from 'aws-cdk-lib/aws-route53'
import { CloudFrontTarget } from 'aws-cdk-lib/aws-route53-targets'
import { Bucket, BlockPublicAccess, BucketEncryption } from 'aws-cdk-lib/aws-s3'

const domainName = 'nomadicnode.net'
const wwwDomainName = `www.${domainName}`

export class SiteStack extends Stack {
  readonly siteBucket: Bucket
  readonly distribution: Distribution

  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props)

    this.siteBucket = new Bucket(this, 'SiteBucket', {
      blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
      encryption: BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    })

    // Route 53 created this zone with the domain, so we refer to it, not create it.
    const zone = HostedZone.fromHostedZoneAttributes(this, 'Zone', {
      hostedZoneId: 'Z02737624RK4JY4DS9PH',
      zoneName: domainName,
    })

    const certificate = new Certificate(this, 'SiteCertificate', {
      domainName,
      subjectAlternativeNames: [wwwDomainName],
      validation: CertificateValidation.fromDns(zone),
    })

    this.distribution = new Distribution(this, 'SiteDistribution', {
      domainNames: [domainName, wwwDomainName],
      certificate,
      defaultRootObject: 'index.html',
      defaultBehavior: {
        origin: S3BucketOrigin.withOriginAccessControl(this.siteBucket),
        viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
      },
      // React Router handles paths like /experience, but S3 has no such file.
      // S3 answers 403 (not 404) because CloudFront can't list the bucket.
      errorResponses: [403, 404].map((httpStatus) => ({
        httpStatus,
        responseHttpStatus: 200,
        responsePagePath: '/index.html',
      })),
    })

    const target = RecordTarget.fromAlias(
      new CloudFrontTarget(this.distribution),
    )
    new ARecord(this, 'SiteARecord', { zone, target })
    new AaaaRecord(this, 'SiteAaaaRecord', { zone, target })
    new ARecord(this, 'WwwARecord', { zone, target, recordName: 'www' })
    new AaaaRecord(this, 'WwwAaaaRecord', { zone, target, recordName: 'www' })

    // The deploy workflow reads these to know where to upload the site.
    new CfnOutput(this, 'BucketName', { value: this.siteBucket.bucketName })
    new CfnOutput(this, 'DistributionId', {
      value: this.distribution.distributionId,
    })
  }
}
