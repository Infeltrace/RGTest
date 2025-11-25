/**
 * Created by DmytroFedorenko on 19.11.2025.
 */

public with sharing class ExternalIframeConfigSelector {

    public static List<External_IFRAME_Config__mdt> selectConfiguration(String configDeveloperName) {
        return [
                SELECT
                        External_URL__c,
                        Allowed_Origins__c,
                        Description__c,
                        Iframe_Sandbox__c
                FROM External_IFRAME_Config__mdt
                WHERE DeveloperName =: configDeveloperName
                AND Active__c = TRUE
        ];
    }

}