import { App } from 'aws-cdk-lib'
import { Template } from 'aws-cdk-lib/assertions'
import { test } from 'vitest'
import { SiteStack } from '../lib/site-stack.ts'

test('site bucket blocks all public access', () => {
  const app = new App()
  const stack = new SiteStack(app, 'SiteStack')
  const template = Template.fromStack(stack)
  template.hasResourceProperties('AWS::S3::Bucket', {
    PublicAccessBlockConfiguration: {
      BlockPublicAcls: true,
      BlockPublicPolicy: true,
      IgnorePublicAcls: true,
      RestrictPublicBuckets: true,
    },
  })
})

test('site destribution returns index.html for unknown paths', () => {
  const app = new App()
  const stack = new SiteStack(app, 'SiteStack')
  const template = Template.fromStack(stack)
  template.hasResourceProperties('AWS::CloudFront::Distribution', {
    DistributionConfig: {
      CustomErrorResponses: [
        {
          ErrorCode: 403,
          ResponsePagePath: '/index.html',
          ResponseCode: 200,
        },
        {
          ErrorCode: 404,
          ResponsePagePath: '/index.html',
          ResponseCode: 200,
        },
      ],
    },
  })
})
