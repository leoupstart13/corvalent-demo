targetScope = 'subscription'

param location string = 'eastus'
param resourceGroupName string = 'rg-corvalent-demo'
param appName string = 'swa-corvalent-demo'
param tags object = {
  project: 'corvalent-demo'
  environment: 'demo'
  managedBy: 'upstart13'
}

resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: resourceGroupName
  location: location
  tags: tags
}

module swa 'modules/static-web-app.bicep' = {
  name: 'swa-deploy'
  scope: rg
  params: {
    name: appName
    location: location
    tags: tags
  }
}

output staticWebAppUrl string = swa.outputs.url
output resourceGroupName string = rg.name
