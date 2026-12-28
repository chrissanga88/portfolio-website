import { Stack, type StackProps } from 'aws-cdk-lib'
import type { Construct } from 'constructs'

export class SiteStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props)

    // The bucket, CloudFront, certificate and DNS record go here.
  }
}
