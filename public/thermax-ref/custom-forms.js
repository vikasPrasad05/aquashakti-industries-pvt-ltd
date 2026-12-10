/* (function ($) {
// contact form milti select box

// Store dropdown states to prevent conflicts
    let activeDropdown = null;
    
    // Initialize all custom select dropdowns
    function initCustomSelects() {
        $('.form-field.checkbox-select').each(function(index) {
            const $field = $(this);
            const $trigger = $field.find('.select-trigger');
            const $dropdown = $field.find('.select-dropdown');
            const $hiddenInput = $field.find('input[type="hidden"]');
            
            // Ensure dropdown is hidden initially
            $dropdown.hide();
            
            // Remove any existing event listeners to prevent duplicates
            $trigger.off('click');
            $dropdown.find('input[type="checkbox"]').off('change');
            $dropdown.find('.single-option').off('click');
            
            // Toggle dropdown on trigger click
            $trigger.on('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Close other dropdowns
                if (activeDropdown && activeDropdown !== $dropdown[0]) {
                    $(activeDropdown).hide();
                }
                
                // Toggle current dropdown
                $dropdown.toggle();
                
                // Update active dropdown reference
                activeDropdown = $dropdown.is(':visible') ? $dropdown[0] : null;
            });
            
            // Handle checkbox changes
            $dropdown.find('input[type="checkbox"]').on('change', function(e) {
                e.stopPropagation();
                updateSelectedValues($field, $dropdown, $hiddenInput);
            });
            
            // Handle single options
            $dropdown.find('.single-option').on('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const value = $(this).data('value');
                const label = $(this).text();
                
                // Clear all checkboxes
                $dropdown.find('input[type="checkbox"]').prop('checked', false);
                
                // Set hidden input
                $hiddenInput.val(value);
                
                // Update trigger text
                $trigger.find('.placeholder').text(label);
                $trigger.addClass('has-value');
                
                // Close dropdown
                $dropdown.hide();
                activeDropdown = null;
            });
            
            function updateSelectedValues() {
                const selectedValues = [];
                const selectedLabels = [];
                
                $dropdown.find('input[type="checkbox"]:checked').each(function() {
                    selectedValues.push($(this).val());
                    const labelText = $(this).closest('label').text().trim();
                    selectedLabels.push(labelText);
                });
                
                // Update hidden input
                $hiddenInput.val(selectedValues.join(','));
                
                // Update trigger text
                if (selectedLabels.length > 0) {
                    let displayText = selectedLabels.join(', ');
                    if (displayText.length > 60) {
                        displayText = displayText.substring(0, 57) + '...';
                    }
                    $trigger.find('.placeholder').text(displayText);
                    $trigger.addClass('has-value');
                } else {
                    $trigger.find('.placeholder').text('Please let us know who you are?');
                    $trigger.removeClass('has-value');
                }
            }
        });
    }
    
    // Close dropdowns when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.form-field.checkbox-select').length) {
            $('.select-dropdown').hide();
            activeDropdown = null;
        }
    });
    
    // Initialize
    initCustomSelects();

// contact form milti select box



})(jQuery); */