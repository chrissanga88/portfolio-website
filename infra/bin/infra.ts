import { App } from 'aws-cdk-lib'
import { DeployStack } from '../lib/deploy-stack.ts'
import { SiteStack } from '../lib/site-stack.ts'

const app = new App()

// The account comes from the signed-in AWS profile, so no ID is committed.
// CloudFront only accepts certificates from us-east-1.
const env = { account: process.env.CDK_DEFAULT_ACCOUNT, region: 'us-east-1' }

const site = new SiteStack(app, 'SiteStack', { env })

new DeployStack(app, 'DeployStack', {
  env,
  siteBucket: site.siteBucket,
  distribution: site.distribution,
})
