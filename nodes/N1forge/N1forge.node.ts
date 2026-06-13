import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { forexDescription } from './resources/forex';
import { financeDescription } from './resources/finance';
import { quotesDescription } from './resources/quotes';

export class N1forge implements INodeType {
        description: INodeTypeDescription = {
                displayName: '1forge',
                name: 'N8nDevN1forge',
                icon: { light: 'file:./1forge.svg', dark: 'file:./1forge.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Stock and Forex Realtime Quotes Data',
                defaults: { name: '1forge' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevN1forgeApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Forex",
					"value": "Forex",
					"description": ""
				},
				{
					"name": "Finance",
					"value": "Finance",
					"description": ""
				},
				{
					"name": "Quotes",
					"value": "Quotes",
					"description": ""
				}
			],
			"default": ""
		},
		...forexDescription,
		...financeDescription,
		...quotesDescription
                ],
        };
}
