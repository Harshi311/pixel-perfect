document.addEventListener('DOMContentLoaded', function() {
    // Cache elements
    const reportIncidentButton = document.getElementById('reportIncident');
    const incidentForm = document.getElementById('incidentForm');
    const submitIncidentButton = document.getElementById('submitIncident');
    const cancelReportButton = document.getElementById('cancelReport');
    const incidentDescription = document.getElementById('incidentDescription');
    const productionInput = document.getElementById('productionInput');
    const updateProductionButton = document.getElementById('updateProduction');
    const productionDisplay = document.getElementById('production');
    const incidentsInput = document.getElementById('incidentsInput');
    const updateIncidentsButton = document.getElementById('updateIncidents');
    const incidentsDisplay = document.getElementById('incidents');

    // Show the incident report form when the button is clicked
    reportIncidentButton.addEventListener('click', function() {
        incidentForm.style.display = 'block';
        reportIncidentButton.style.display = 'none'; // Hide the button after showing the form
    });

    // Handle form submission
    submitIncidentButton.addEventListener('click', function() {
        const description = incidentDescription.value.trim();
        if (description) {
            alert('Incident reported: ' + description);
            // Here, you would typically send the incident data to a server or save it.
            incidentDescription.value = ''; // Clear the textarea
            incidentForm.style.display = 'none'; // Hide the form
            reportIncidentButton.style.display = 'inline'; // Show the button again
        } else {
            alert('Please provide a description of the incident.');
        }
    });

    // Cancel reporting and hide the form
    cancelReportButton.addEventListener('click', function() {
        incidentForm.style.display = 'none';
        reportIncidentButton.style.display = 'inline'; // Show the button again
    });

    // Update the production value based on user input
    updateProductionButton.addEventListener('click', function() {
        const productionValue = productionInput.value.trim();
        if (productionValue && !isNaN(productionValue)) {
            productionDisplay.textContent = `${productionValue} tons`;
            productionInput.value = ''; // Clear the input field after updating
        } else {
            alert('Please enter a valid numeric production value.');
        }
    });

    // Update the incidents value based on user input
    updateIncidentsButton.addEventListener('click', function() {
        const incidentsValue = incidentsInput.value.trim();
        if (incidentsValue && !isNaN(incidentsValue)) {
            incidentsDisplay.textContent = incidentsValue;
            incidentsInput.value = ''; // Clear the input field after updating
        } else {
            alert('Please enter a valid numeric value for incidents.');
        }
    });

    // Optional: Placeholder functionality for other buttons
    // viewPerformanceButton.addEventListener('click', function() {
    //     alert('Performance view feature is not yet implemented.');
    // });

    // generateReportButton.addEventListener('click', function() {
    //     alert('Report generation feature is not yet implemented.');
    // });
});
