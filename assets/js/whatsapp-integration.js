/* ============================================
   WHATSAPP INTEGRATION MODULE
   Bookedout BNB Website
   
   This file handles:
   - Formatting form data for WhatsApp
   - Generating WhatsApp API URL
   - Opening WhatsApp with pre-filled message
   
   ⚠️ IMPORTANT: Update the WHATSAPP_NUMBER
      variable below with your actual number
   ============================================ */

(function() {
    'use strict';

    // =============================================
    // ⚠️ CONFIGURE YOUR WHATSAPP NUMBER HERE ⚠️
    // Format: Country code + number (no spaces, 
    //         no dashes, no plus sign)
    // Example: '15551234567' for US number
    // =============================================
    const WHATSAPP_NUMBER = '16414998943'; // ← CHANGE THIS TO YOUR NUMBER


    /**
     * Format form data into a readable WhatsApp message
     * @param {Object} formData - Object containing form field values
     * @returns {string} Formatted message string
     */
    function formatWhatsAppMessage(formData) {
        const currentDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        // Build the message with clear formatting
        let message = `🏠 *NEW LEAD - Bookedout BNB*\n`;
        message += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
        
        message += `👤 *Name:* ${formData.fullName}\n`;
        message += `📧 *Email:* ${formData.email}\n`;
        message += `📱 *Phone:* ${formData.phone}\n`;
        
        if (formData.listingUrl) {
            message += `🔗 *Listing URL:* ${formData.listingUrl}\n`;
        }
        
        message += `🎯 *Service:* ${formData.service}\n`;
        
        if (formData.message) {
            message += `\n💬 *Message:*\n${formData.message}\n`;
        }
        
        message += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
        message += `📅 *Submitted:* ${currentDate}\n`;
        message += `🌐 *Source:* Website Lead Form`;

        return message;
    }


    /**
     * Generate WhatsApp API URL
     * @param {string} message - The formatted message to send
     * @returns {string} Complete WhatsApp API URL
     */
    function generateWhatsAppURL(message) {
        const encodedMessage = encodeURIComponent(message);
        return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
    }


    /**
     * Send data to WhatsApp
     * Main function called by the form handler
     * @param {Object} formData - Object containing all form field values
     * @returns {boolean} True if WhatsApp was opened successfully
     */
    function sendToWhatsApp(formData) {
        try {
            // Format the message
            const message = formatWhatsAppMessage(formData);
            
            // Generate the URL
            const whatsappURL = generateWhatsAppURL(message);
            
            // Open WhatsApp in a new tab/window
            window.open(whatsappURL, '_blank');
            
            return true;
        } catch (error) {
            console.error('WhatsApp Integration Error:', error);
            return false;
        }
    }


    // ===== Expose the function globally =====
    // This allows form-handler.js to call it
    window.BookedoutBNB = window.BookedoutBNB || {};
    window.BookedoutBNB.sendToWhatsApp = sendToWhatsApp;

})();
