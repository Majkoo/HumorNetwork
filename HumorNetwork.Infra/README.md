# LocalHumorModel on Azure Static Web Apps

[main.bicep](main.bicep) creates one Free Static Web App named `localhumormodel` in West Europe. Angular and the media collection share the same origin. The .NET project checks the release package.

## GitHub Actions

[The workflow](../.github/workflows/static-web-app.yml) builds the infrastructure project, compiles Bicep, runs Angular lint and tests, then builds the browser bundle for pull requests and pushes to `master`. A push or manual run on `master` also deploys to the `production` environment. Production deployments run one at a time.

1. In GitHub, create the `production` environment and restrict deployments to `master`.
2. Configure [Azure login with OpenID Connect](https://learn.microsoft.com/azure/developer/github/connect-from-azure-openid-connect) for the environment. The federated credential subject for this repository is `repo:Majkoo/HumorNetwork:environment:production`. Set the environment secrets `AZURE_CLIENT_ID`, `AZURE_TENANT_ID` and `AZURE_SUBSCRIPTION_ID`. The identity needs permission to read the resource group, deploy Bicep, manage Static Web Apps and list deployment secrets. For least privilege, pre-create `rg-localhumormodel` and grant Contributor on that group. Automatic group creation additionally requires subscription-level resource group read and write permissions.
3. Run `./HumorNetwork.Infra/Pack-Media.ps1` from the repository root. Attach `HumorNetwork.Infra/bin/media/content.tar.gz` to a GitHub Release in this repository, for example `media-v1`. Release assets in public repositories are public. Only publish content you have permission to distribute.
4. Set the environment variables `MEDIA_TAG` to the release tag and `MEDIA_SHA256` to the hash printed by the packaging script. For a new collection, use a new release tag and update both values.
5. Run **LocalHumorModel** from the Actions tab on `master` or push to that branch.

The deployment job restores the verified archive into the browser artifact and validates all media and Free plan limits before Azure login. [Ensure-Hosting.ps1](Ensure-Hosting.ps1) creates a missing group, then runs Bicep only if the named app is absent. Existing Free apps are reused. An Azure lookup error or a different SKU stops deployment. Apply future changes to existing infrastructure explicitly through the manual steps below. The job masks the deployment token and passes it directly to the [Static Web Apps deployment action](https://learn.microsoft.com/azure/static-web-apps/build-configuration) in the same job. The action publishes the prepared files without rebuilding Angular.

## Prepare the site

Run the following PowerShell commands from the solution root with .NET 10, Node.js and Azure CLI installed. Restore [the media collection](../HumorNetwork.client/README.md#local-media) before building. Git excludes it.

```powershell
az bicep install
dotnet msbuild HumorNetwork.Infra/HumorNetwork.Infra.csproj -t:BuildTemplate
npm.cmd --prefix HumorNetwork.client ci
npm.cmd --prefix HumorNetwork.client run build -- --configuration production
$site = 'HumorNetwork.client/dist/HumorNetwork.client/browser'
dotnet run --project HumorNetwork.Infra -- $site
if ($LASTEXITCODE) { throw 'Site validation failed' }
```

The checker verifies the entry page, hosting configuration, both catalogs and every referenced file. It applies a conservative 250,000,000-byte budget and a 15,000-file limit. [Azure quotas](https://learn.microsoft.com/en-us/azure/static-web-apps/quotas) also limit storage across environments to 500 MB and included monthly bandwidth to 100 GB per Free subscription. Check other deployments separately.

## Provision and publish manually

Select the intended subscription before creating resources. Review the proposed changes before running the deployment.

```powershell
az login
az account show --query "{subscription:name,id:id}"
$group = 'rg-localhumormodel'
az group create --name $group --location westeurope
az deployment group what-if --resource-group $group --template-file HumorNetwork.Infra/main.bicep
```

Provisioning and publishing are separate steps. Use the [Static Web Apps CLI](https://learn.microsoft.com/en-us/azure/static-web-apps/static-web-apps-cli-deploy) for the upload. The template outputs the app name and URL only.

```powershell
$result = az deployment group create --resource-group $group --template-file HumorNetwork.Infra/main.bicep --query properties.outputs --output json | ConvertFrom-Json
if ($LASTEXITCODE -or !$result.appName.value) { throw 'Provisioning failed' }
npx.cmd --yes @azure/static-web-apps-cli deploy $site --app-name $result.appName.value --resource-group $group --env production
$result.siteUrl.value
```

Open the HTTPS URL and refresh `/feed/setup`, `/stats/preferences` and a valid pair link. [Navigation fallback](../HumorNetwork.client/public/staticwebapp.config.json) serves Angular for deep links. A missing file under `/content/` should return 404. Verify that a real pair plays and camera setup works. A new hostname uses separate browser permissions, model storage and reaction history.
