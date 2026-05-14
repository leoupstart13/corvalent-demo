using './main.bicep'

param location = 'eastus'
param resourceGroupName = 'rg-corvalent-demo'
param appName = 'swa-corvalent-demo'
param tags = {
  project: 'corvalent-demo'
  environment: 'demo'
  managedBy: 'upstart13'
}
