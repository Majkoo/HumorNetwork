targetScope = 'resourceGroup'

@description('Static Web App name shared by manual and automated deployments.')
param name string = 'localhumormodel'

@description('Azure Static Web Apps region.')
param location string = 'westeurope'

resource site 'Microsoft.Web/staticSites@2024-11-01' = {
  name: name
  location: location
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  properties: {}
}

output appName string = site.name
output siteUrl string = 'https://${site.properties.defaultHostname}'
