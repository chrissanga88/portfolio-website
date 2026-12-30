import { App } from 'aws-cdk-lib'
import { Template } from 'aws-cdk-lib/assertions'
import { test } from 'vitest'
import { SiteStack } from '../lib/site-stack.ts'
import { DeployStack } from '../lib/deploy-stack.ts'

test('only main in this repo can assume the deploy role', () => {
  const app = new App()
  const siteStack = new SiteStack(app, 'SiteStack')
  const stack = new DeployStack(app, 'DeployStack', {
    siteBucket: siteStack.siteBucket,
    distribution: siteStack.distribution,
  })
  const template = Template.fromStack(stack)
  template.hasResourceProperties('AWS::IAM::Role', {
    AssumeRolePolicyDocument: {
      Statement: [
        {
          Condition: {
            StringEquals: {
              'token.actions.githubusercontent.com:aud': 'sts.amazonaws.com',
              'token.actions.githubusercontent.com:sub':
                'repo:chrissanga88@138824054/portfolio-website@1506488889:ref:refs/heads/main',
            },
          },
        },
      ],
    },
  })
})
