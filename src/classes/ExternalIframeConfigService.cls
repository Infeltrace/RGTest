/**
 * Created by DmytroFedorenko on 19.11.2025.
 */

public with sharing class ExternalIframeConfigService {

    @AuraEnabled
    public static List<External_IFRAME_Config__mdt> getConfig(String developerName) {
        //TODO add validation and add validationText to custom label and add log creation(logEvent)
        return ExternalIframeConfigSelector.selectConfiguration(developerName);
    }

    public void logEvent(String name, String eventType, String message) {

    }



    @AuraEnabled
    public static Boolean isUrlFrameable(String url) {
        try {
            HttpRequest req = new HttpRequest();
            req.setEndpoint(url);
            req.setMethod('HEAD'); // We only need headers, not the body
            req.setTimeout(5000);

            Http http = new Http();
            HttpResponse res = http.send(req);

            // Check for X-Frame-Options header

            System.debug('res.=' + res.getHeader('X-Frame-Options'));
            if (res.getHeader('X-Frame-Options') != null) {
                // If DENY or SAMEORIGIN exist, we usually cannot frame it in Salesforce
                return false;
            }

            // Ideally, you should also check Content-Security-Policy (frame-ancestors),
            // but that parsing is complex. X-Frame-Options catches most legacy blocks.

            return true;
        } catch (Exception e) {
            System.debug('e=' + e);
            System.debug('e=' + e.getMessage());
            // If the URL is unreachable or throws an error, assume it's not frameable
            return false;
        }
    }
}