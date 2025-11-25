/**
 * Created by DmytroFedorenko on 19.11.2025.
 */

import {api, LightningElement} from 'lwc';
import selectConfiguration from '@salesforce/apex/ExternalIframeConfigService.getConfig'
import testURL from '@salesforce/apex/ExternalIframeConfigService.isUrlFrameable'

export default class LightningFlowScreen extends LightningElement {

    @api configDeveloperName;
    @api flowMessage;
    @api heightPx;
    @api widthPx;
    @api showHeader;
    @api allowRefresh;

    // variant = 'error'; // error | success | warning | info

    iframeUrl;
    isIframeLoaded = false;
    isShowError = false;
    isShowIframe = false;
    isShowSpinner = false;

    flowLabel = 'ERROR!'; // TODO add to custom labels

    handleIframeLoad() {
        console.log('successfully loaded!');
        this.isIframeLoaded = true;
    }

    closeToast() {
        this.isShowError = false;
    }

    handleIframeError() {
        console.log('error from handleIframeError!');
    }

    addGlobalEventListener() {
        window.addEventListener("message", this.handleDashboardEvent);
    }

    removeGlobalEventListener() {
        window.removeEventListener("message", this.handleDashboardEvent);
    }

    handleDashboardEvent = (event) => {

        console.log('handleDashboardEvent');
        let iFrame = this.template.querySelector("iframe");
        console.log('iFrame');
        console.log(iFrame);
        if (this.iframeUrl
            && event.origin
            && this.iframeUrl.startsWith(event.origin)
            && event.source === iFrame.contentWindow) {

            let dashboardInfo = JSON.parse(event);
            console.log('dashboardInfo');
            console.log(dashboardInfo);
        }
    }

    connectedCallback() {
        this.addGlobalEventListener();
        this.isShowSpinner = true;
        console.log('connectedCallback');

        //TODO add dimension to metadata
        if(this.heightPx) {
            this.heightPx += 'px';
        }

        if(this.widthPx) {
            this.widthPx += 'px';
        }

        try {
            selectConfiguration(
                {developerName: this.configDeveloperName}
            ).then(result => {
                if(result[0].External_URL__c) {
                    this.iframeUrl = result[0].External_URL__c;

                    testURL({
                        url: this.iframeUrl
                    }).then(result => {
                        console.log('result test URL');
                        console.log(result);
                    });
                    this.isShowIframe = true;
                } else {
                    //TODO add error notification and creation log
                }
                this.isShowSpinner = false;

                setTimeout(() => {
                    const iframe = this.template.querySelectorAll('iframe');
                    const doc = iframe.contentDocument || iframe.contentWindow.document;
                    const body = doc.body;
                    if (!body || body.innerHTML.trim() === '') {
                        console.log('now it works!!');
                    }

                    if (!this.isIframeLoaded) {
                        this.isShowIframe = false;
                        this.isShowSpinner = false;
                        this.isShowError = true;
                    }
                }, 1000);
            });
        } catch (exception) {
            //todo add log creation with msg from custom labels
            console.log('exception');
            console.log(exception);
        }
    }
}