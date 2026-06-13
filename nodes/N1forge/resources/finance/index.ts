import type { INodeProperties } from 'n8n-workflow';

export const financeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					]
				}
			},
			"options": [
				{
					"name": "GET Quotes",
					"value": "GET Quotes",
					"action": "Get quotes for all symbols",
					"description": "Get quotes",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/quotes"
						}
					}
				},
				{
					"name": "GET Symbols",
					"value": "GET Symbols",
					"action": "Get a list of symbols for which we provide real-time quotes",
					"description": "Symbol List",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/symbols"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /quotes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"GET Quotes"
					]
				}
			}
		},
		{
			"displayName": "GET /symbols",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"GET Symbols"
					]
				}
			}
		},
];
