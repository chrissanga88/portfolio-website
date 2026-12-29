import { Stack, type StackProps, RemovalPolicy } from 'aws-cdk-lib'
import type { Construct } from 'constructs'
import { Bucket, BlockPublicAccess, BucketEncryption } from 'aws-cdk-lib/aws-s3'

export class SiteStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props)

    new Bucket(this, 'SiteBucket', {
      blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
      encryption: BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    })
  }
}
