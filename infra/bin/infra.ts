import { App } from 'aws-cdk-lib'
import { SiteStack } from '../lib/site-stack.ts'

const app = new App()

new SiteStack(app, 'SiteStack', {
  // The account comes from the signed-in AWS profile, so no ID is committed.
  // CloudFront only accepts certificates from us-east-1.
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: 'us-east-1' },
})
