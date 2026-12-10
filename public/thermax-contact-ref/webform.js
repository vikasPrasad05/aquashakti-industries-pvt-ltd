(function ($, Drupal, once) {
	var val = $('#breadcrumb .enquiry-btn').attr('extra-class');
	if (val && val.trim() !== '') {
		console.log('Attribute has value:', val);
		$('body').addClass(val.trim());
	}
	
	// toggle dropdown
	document.addEventListener('click', function (e) {
		const trigger = e.target.closest('.checkbox-select .select-trigger');
		if (!trigger) return;

		e.preventDefault();
		const wrapper = trigger.closest('.checkbox-select');
		wrapper.classList.toggle('active');
	});
	

	// SINGLE OPTION click (acts like normal select)
	document.addEventListener('click', function (e) {
		const option = e.target.closest('.checkbox-select .single-option');
		if (!option) return;

		const wrapper = option.closest('.checkbox-select');
		const placeholder = wrapper.querySelector('.placeholder');
		const hiddenInput = wrapper.querySelector('#looking_for');

		// deactivate others
		wrapper.querySelectorAll('.single-option').forEach(o => o.classList.remove('active'));

		option.classList.add('active');

		placeholder.textContent = option.textContent.trim();
		hiddenInput.value = option.dataset.value;

		// uncheck all checkboxes
		wrapper.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);

		wrapper.classList.remove('active'); // close dropdown
	});
	

	// CHECKBOX change (multi-select)
	document.addEventListener('change', function (e) {
		if (!e.target.matches('.checkbox-select input[type="checkbox"]')) return;

		const wrapper = e.target.closest('.checkbox-select');
		const checkboxes = wrapper.querySelectorAll('input[type="checkbox"]');
		const placeholder = wrapper.querySelector('.placeholder');
		const hiddenInput = wrapper.querySelector('#looking_for');

		const labels = [];
		const values = [];

		checkboxes.forEach(c => {
			if (c.checked) {
				labels.push(c.parentNode.textContent.trim());
				values.push(c.value);
			}
		});

		// remove active from single options
		wrapper.querySelectorAll('.single-option').forEach(o => o.classList.remove('active'));

		placeholder.textContent = labels.length
		? labels.join(', ')
		: 'Please let us know who you are *';

		if (!hiddenInput) {
			console.log('Hidden field not found!');
			return;
		}
		hiddenInput.value = values.join('|');
	});
	

	// close on outside click
	document.addEventListener('click', function (e) {
		document.querySelectorAll('.checkbox-select.active').forEach(el => {
			if (!el.contains(e.target)) {
				el.classList.remove('active');
			}
		});
	});
	
	
	function validateNumber(evt) {
		var e = evt || window.event;
		var key = e.keyCode || e.which;
		if (!e.shiftKey && !e.altKey && !e.ctrlKey &&
		// numbers   
		key >= 48 && key <= 57 ||
		// Numeric keypad
		key >= 96 && key <= 105 ||
		// + symbol
		key == 107 || key == 43 ||key == 187 ||
		// Backspace and Tab and Enter
		key == 8 || key == 9 || key == 13 ||
		// Home and End
		key == 35 || key == 36 ||
		// left and right arrows
		key == 37 || key == 39 ||
		// Del and Ins
		key == 46 || key == 45) {
			// input is VALID
		}
		else {
			// input is INVALID
			e.returnValue = false;
			if (e.preventDefault) e.preventDefault();
		}
	}

	$('body').on('change', "#edit-mobile-number, #edit-mobile-number--2", function (e) {
		validateNumber(e);
	});
	
	$('#request-call-back .upload-resume').hide();
	/* Request a call back Enquiry */
	$('body').on('change', "#request-call-back #edit-who-you-are", function () {
		var whoYouAre = $(this).val();
		console.log(whoYouAre);
		/* if (whoYouAre === 'Job Seeker') {
			//window.open('https://www.naukri.com/thermax-jobs-careers-1261', '_blank');
			window.location.href = "https://www.naukri.com/thermax-jobs-careers-1261";
		} */
		if (whoYouAre === 'Job Seeker') {
			$('#request-call-back .upload-resume').show();
		} else {
			$('#request-call-back .upload-resume').hide();
		}
	});
	
	/* Request a call back Enquiry */
	$('body').on('change', "#request-call-back #edit-who-you-are--2", function () {
		var whoYouAre = $(this).val();
		console.log(whoYouAre);
		/* if (whoYouAre === 'Job Seeker') {
			//window.open('https://www.naukri.com/thermax-jobs-careers-1261', '_blank');
			window.location.href = "https://www.naukri.com/thermax-jobs-careers-1261";
		} */
		if (whoYouAre === 'Job Seeker') {
			$('#request-call-back .upload-resume').show();
		} else {
			$('#request-call-back .upload-resume').hide();
		}
	});
	
	
	
	/* Category - Submit Enquiry */
	$("#submit-enquiry-form form .otherOption").hide();
	$('body').on('change', "#submit-enquiry-form form #edit-industry", function () {
		var industry = $(this).val();
		console.log(industry);
		if (industry === 'Others') {
			$("#submit-enquiry-form form .otherOption").show();
		} else {
			$("#submit-enquiry-form form .otherOption").hide();
		}
	});
	
	/* Sub Category - Submit Enquiry */
	$("#sub-category-submit-enquiry-form form .otherOption").hide();
	$('body').on('change', "#sub-category-submit-enquiry-form form #edit-industry--2", function () {
		var industry = $(this).val();
		console.log(industry);
		if (industry === 'Others') {
			$("#sub-category-submit-enquiry-form form .otherOption").show();
		} else {
			$("#sub-category-submit-enquiry-form form .otherOption").hide();
		}
	});
	
	/* Product - submit Enquiry */
	$("#product-submit-enquiry-form form .otherOption").hide();
	$('body').on('change', "#product-submit-enquiry-form form #edit-industry--3", function () {
		var industry = $(this).val();
		console.log(industry);
		if (industry === 'Others') {
			$("#product-submit-enquiry-form form .otherOption").show();
		} else {
			$("#product-submit-enquiry-form form .otherOption").hide();
		}
	});
	
	/* Digital - submit Enquiry */
	$("#digital-submit-enquiry-form form .otherOption").hide();
	$('body').on('change', "#digital-submit-enquiry-form form #edit-industry--4", function () {
		var industry = $(this).val();
		console.log(industry);
		if (industry === 'Others') {
			$("#digital-submit-enquiry-form form .otherOption").show();
		} else {
			$("#digital-submit-enquiry-form form .otherOption").hide();
		}
	});
	
	
	/* Contact Us */
	$("#contact_us_form form .address_your_enquiry").hide();
	$("#contact_us_form form .otherOption").hide();
	$("#contact_us_form form .address_your_enquiry").hide();
	
	
	$("#contact_us_form form .looking_for").hide();
	//$("#contact_us_form form #customerValues").hide();
	$("#contact_us_form form .industry").hide();
	$("#contact_us_form form .market_segments").hide();
	$("#contact_us_form form .industry_market_segments").hide();
		
	$("#contact_us_form form .who_you_are").after('<div class="col-md-6 customerOption looking_for_options"><div class="form-field checkbox-select"><div class="select-trigger"><span class="placeholder">Are you looking for?</span></div><div class="select-dropdown"><div class="optgroup"><label><input type="checkbox" value="Products">Products</label><label><input type="checkbox" value="Services">Services</label><label><input type="checkbox" value="Spares">Spares</label></div></div></div></div><div class="col-md-6 customerOption looking_for_solution"><div class="form-field checkbox-select"><div class="select-trigger"><span class="placeholder">Select the type of solution you are looking for?</span></div><div class="select-dropdown"><div class="optgroup"><label><input type="checkbox" value="Air Pollution Control Systems">Air Pollution Control Systems</label><label><input type="checkbox" value="Cooling & Heating Solutions">Cooling & Heating Solutions</label><label><input type="checkbox" value="Process Heat Solutions">Process Heat Solutions</label><label><input type="checkbox" value="Steam Engineering Solutions">Steam Engineering Solutions</label><label><input type="checkbox" value="Water & Waste Solutions">Water & Waste Solutions</label><label><input type="checkbox" value="Large Boilers & Fired Heaters">Large Boilers & Fired Heaters</label><label><input type="checkbox" value="Projects & Energy Solutions">Projects & Energy Solutions</label><label><input type="checkbox" value="Bio-CNG Solutions">Bio-CNG Solutions</label><label><input type="checkbox" value="Build-Own-Operate Solutions">Build-Own-Operate Solutions</label><label><input type="checkbox" value="Green Hydrogen">Green Hydrogen</label><label><input type="checkbox" value="Renewable Energy">Renewable Energy</label><label><input type="checkbox" value="Chemicals">Chemicals</label></div></div></div></div>');
	
			
	$("#contact_us_form form .products_looking_for").before('<div class="col-md-12 servicesOption looking_for_services_options"><div class="form-field checkbox-select"><div class="select-trigger"><span class="placeholder">Services</span></div><div class="select-dropdown"><div class="optgroup"><label><input type="checkbox" value="Energy Audit and Utility Piping Consultancy">Energy Audit and Utility Piping Consultancy</label><label><input type="checkbox" value="Enterprise Asset Performance Enhancement Solution">Enterprise Asset Performance Enhancement Solution</label><label><input type="checkbox" value="Genuine and Reliable Spare Parts">Genuine and Reliable Spare Parts</label><label><input type="checkbox" value="Life Extension Services / Residual Life Assessment (RLA)">Life Extension Services / Residual Life Assessment (RLA)</label><label><input type="checkbox" value="Operations & Maintenance of Utilities / Power Plants / Distilleries">Operations & Maintenance of Utilities / Power Plants / Distilleries</label><label><input type="checkbox" value="Plant Improvement Projects">Plant Improvement Projects</label><label><input type="checkbox" value="Proactive, Preventive and Corrective Maintenance Services">Proactive, Preventive and Corrective Maintenance Services</label><label><input type="checkbox" value="Renovation & Modernisation of Plants">Renovation & Modernisation of Plants</label><label><input type="checkbox" value="Retrofits and Upgrades">Retrofits and Upgrades</label><label><input type="checkbox" value="Others">Others</label></div></div></div></div>');
	
	
	$("#contact_us_form form .customerOption").hide();	
	$("#contact_us_form form .productOption").hide();	
	$("#contact_us_form form .products_looking_for").hide();	
	$("#contact_us_form form .looking_for_services_options").hide();	
	$("#contact_us_form form .spares_requirement").hide();	
	$('#contact_us_form .upload-resume').hide();
	
	$('body').on('change', "#contact_us_form form #edit-who-you-are", function () {
		var who_you_are = $(this).val();
		console.log(who_you_are);
		if (who_you_are === 'Investor or Analyst' || who_you_are === 'Media Representative' || who_you_are === 'Government Official' || who_you_are === 'Job Seeker' || who_you_are === 'Socical Worker' || who_you_are === 'Vendor' || who_you_are === 'Others') {
			$("#contact_us_form form .address_your_enquiry").show();
			$("#contact_us_form form .customerOption").hide();
			$("#contact_us_form form .productOption").hide();
			$("#contact_us_form form .enquiry_details").hide();	
			
			
			$("#contact_us_form form .air_pollution_control_systems").hide();
			$("#contact_us_form form .cooling_and_heating_solutions").hide();
			$("#contact_us_form form .process_heat_solutions").hide();
			$("#contact_us_form form .steam_engineering_solutions").hide();
			$("#contact_us_form form .water_and_waste_solutions").hide();
			$("#contact_us_form form .large_boilers_and_fired_heaters").hide();
			$("#contact_us_form form .projects_and_energy_solutions").hide();
			$("#contact_us_form form .bio_cng_solutions").hide();
			$("#contact_us_form form .build_own_operate_solutions").hide();
			$("#contact_us_form form .green_hydrogen").hide();
			$("#contact_us_form form .renewable_energy").hide();
			$("#contact_us_form form .chemicals").hide();	
			$("#contact_us_form form .products_looking_for").hide();
			$("#contact_us_form form .looking_for_services_options").hide();		
			$("#contact_us_form form .spares_requirement").hide();	
			$("#contact_us_form form .otherOption").hide();		
			
			$("#contact_us_form form input[name='looking_for_solutions']").val('');
			$("#contact_us_form form input[name='looking_for']").val('');
			$("#contact_us_form form input[name='services']").val('');
			$("#contact_us_form form #edit-air-pollution-control-systems").val('');
			$("#contact_us_form form #edit-cooling-and-heating-solutions").val('');
			$("#contact_us_form form #edit-process-heat-solutions").val('');
			$("#contact_us_form form #edit-steam-engineering-solutions").val('');
			$("#contact_us_form form #edit-water-and-waste-solutions").val('');
			$("#contact_us_form form #edit-large-boilers-and-fired-heaters").val('');
			$("#contact_us_form form #edit-projects-and-energy-solutions").val('');
			$("#contact_us_form form #edit-bio-cng-solutions").val('');
			$("#contact_us_form form #edit-build-own-operate-solutions").val('');
			$("#contact_us_form form #edit-green-hydrogen").val('');
			$("#contact_us_form form #edit-renewable-energy").val('');
			$("#contact_us_form form #edit-chemicals").val('');
			$("#contact_us_form form #edit-spares-requirement").val('');
			
			$("#contact_us_form form #edit-industry").val('');
			$("#contact_us_form form #edit-other-industry").val('');
			
			if (who_you_are === 'Socical Worker'){				
				$("#contact_us_form form #edit-address-your-enquiry").val('');
			}
			if (who_you_are === 'Vendor' || who_you_are === 'Investor or Analyst' || who_you_are === 'Media Representative' || who_you_are === 'Government Official' || who_you_are === 'Others'){				
				$("#contact_us_form form #edit-enquiry-details").val('');
			}			
		} else if(who_you_are === 'Customer') {
			$("#contact_us_form form .address_your_enquiry").hide();
			$("#contact_us_form form .customerOption").show();
			$("#contact_us_form form .productOption").show();
			//$("#contact_us_form form .customerOption .select-dropdown").show();
			$("#contact_us_form form .enquiry_details").show();
		} else {
			$("#contact_us_form form .address_your_enquiry").hide();
			$("#contact_us_form form .customerOption").hide();
			$("#contact_us_form form .productOption").hide();
			$("#contact_us_form form .enquiry_details").show();	
		}		
		
		/* if (who_you_are === 'Job Seeker') {
			//window.open('https://www.naukri.com/thermax-jobs-careers-1261', '_blank');
			window.location.href = "https://www.naukri.com/thermax-jobs-careers-1261";
		} */
		
		if (who_you_are === 'Job Seeker') {
			$('#contact_us_form .upload-resume').show();
		} else {
			$('#contact_us_form .upload-resume').hide();
		}
	});
	
	$('body').on('change', "#contact_us_form form #edit-industry", function () {
		var industry = $(this).val();
		console.log(industry);
		if (industry === 'Others') {
			$("#contact_us_form form .otherOption").show();
		} else {
			$("#contact_us_form form .otherOption").hide();
		}
	});
		
	// Global array
	let looking_for_options = [];
	$('body').on('change', '#contact_us_form .looking_for_options input[type="checkbox"]', function () {		
		let value = $(this).val();

		if ($(this).is(':checked')) {
			// Add if not already present
			if (!looking_for_options.includes(value)) {
				looking_for_options.push(value);
			}
		} else {
			// Remove if unchecked
			looking_for_options = looking_for_options.filter(item => item !== value);
		}
		//console.log("Updated Array:", looking_for_options);
		
		if (looking_for_options.includes("Products")) {
			$("#contact_us_form form .products_looking_for").show();
		} else {
			$("#contact_us_form form .products_looking_for").hide();
		}
		
		if (looking_for_options.includes("Services")) {
			$("#contact_us_form form .looking_for_services_options").show();
		} else {
			$("#contact_us_form form .looking_for_services_options").hide();
		}
		
		if (looking_for_options.includes("Spares")) {
			$("#contact_us_form form .spares_requirement").show();
		} else {
			$("#contact_us_form form .spares_requirement").hide();
		}
		console.log(looking_for_options.join(';'));		
		$("#contact_us_form input[name='looking_for']").val(looking_for_options.join(';'));
	});
	
		
	$("#contact_us_form form .air_pollution_control_systems").hide();
	$("#contact_us_form form .cooling_and_heating_solutions").hide();
	$("#contact_us_form form .process_heat_solutions").hide();
	$("#contact_us_form form .steam_engineering_solutions").hide();
	$("#contact_us_form form .water_and_waste_solutions").hide();
	$("#contact_us_form form .large_boilers_and_fired_heaters").hide();
	$("#contact_us_form form .projects_and_energy_solutions").hide();
	$("#contact_us_form form .bio_cng_solutions").hide();
	$("#contact_us_form form .build_own_operate_solutions").hide();
	$("#contact_us_form form .green_hydrogen").hide();
	$("#contact_us_form form .renewable_energy").hide();
	$("#contact_us_form form .chemicals").hide();
	// Global array
	let looking_for_solution = [];
	$('body').on('change', '#contact_us_form .looking_for_solution input[type="checkbox"]', function () {		
		let value = $(this).val();
		$("#contact_us_form form .products_looking_for").show();

		if ($(this).is(':checked')) {
			// Add if not already present
			if (!looking_for_solution.includes(value)) {
				looking_for_solution.push(value);
			}
		} else {
			// Remove if unchecked
			looking_for_solution = looking_for_solution.filter(item => item !== value);
		}
		//console.log("Updated Array:", looking_for_solution);
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Air Pollution Control Systems")) {
			$("#contact_us_form form .air_pollution_control_systems").show();
		} else {
			$("#contact_us_form form .air_pollution_control_systems").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Cooling & Heating Solutions")) {
			$("#contact_us_form form .cooling_and_heating_solutions").show();
		} else {
			$("#contact_us_form form .cooling_and_heating_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Process Heat Solutions")) {
			$("#contact_us_form form .process_heat_solutions").show();
		} else {
			$("#contact_us_form form .process_heat_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Steam Engineering Solutions")) {
			$("#contact_us_form form .steam_engineering_solutions").show();
		} else {
			$("#contact_us_form form .steam_engineering_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Water & Waste Solutions")) {
			$("#contact_us_form form .water_and_waste_solutions").show();
		} else {
			$("#contact_us_form form .water_and_waste_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Large Boilers & Fired Heaters")) {
			$("#contact_us_form form .large_boilers_and_fired_heaters").show();
		} else {
			$("#contact_us_form form .large_boilers_and_fired_heaters").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Projects & Energy Solutions")) {
			$("#contact_us_form form .projects_and_energy_solutions").show();
		} else {
			$("#contact_us_form form .projects_and_energy_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Bio-CNG Solutions")) {
			$("#contact_us_form form .bio_cng_solutions").show();
		} else {
			$("#contact_us_form form .bio_cng_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Build-Own-Operate Solutions")) {
			$("#contact_us_form form .build_own_operate_solutions").show();
		} else {
			$("#contact_us_form form .build_own_operate_solutions").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Green Hydrogen")) {
			$("#contact_us_form form .green_hydrogen").show();
		} else {
			$("#contact_us_form form .green_hydrogen").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Renewable Energy")) {
			$("#contact_us_form form .renewable_energy").show();
		} else {
			$("#contact_us_form form .renewable_energy").hide();
		}
		
		if (looking_for_options.includes("Products") && looking_for_solution.includes("Chemicals")) {
			$("#contact_us_form form .chemicals").show();
		} else {
			$("#contact_us_form form .chemicals").hide();
		}
		
		if (looking_for_options.length > 0) {
			$("#contact_us_form form .products_looking_for").show();
		} else {
			$("#contact_us_form form .products_looking_for").hide();
		}		
		$("#contact_us_form input[name='looking_for_solutions']").val(looking_for_solution.join(';'));
	});
	
	
	let services = [];
	$('body').on('change', '#contact_us_form .looking_for_services_options .select-dropdown input[type="checkbox"]', function () {
		let value = $(this).val();
		if ($(this).is(':checked')) {
			if (!services.includes(value)) {
				services.push(value);
			}
		} else {
			services = services.filter(item => item !== value);
		}
		$("#contact_us_form input[name='services']").val(services.join(';'));
	});
	
})(jQuery, Drupal, once);





/* (function (Drupal, once) {
	Drupal.behaviors.customRecaptchaValidation = {
		attach: function (context) {
			once('recaptchaCheck', context.querySelectorAll('form')).forEach(function (form) {
				form.addEventListener('submit', function (e) {
					
					// Get captcha field inside THIS form
					var responseField = form.querySelector('[name^="g-recaptcha-response"]');

					if (!responseField || !responseField.value.trim()) {
						alert('Please complete the reCAPTCHA.');

						// ?? stop form submit
						e.preventDefault();

						// ?? stop popup closing
						e.stopPropagation();
						e.stopImmediatePropagation();

						return false;
					}

				}, true); // <-- IMPORTANT (capture phase)

			});
		}
	};
})(Drupal, once); */


/* (function (Drupal, once) {
  Drupal.behaviors.customRecaptchaValidation = {
    attach: function (context) {

      once('recaptchaCheck', context.querySelectorAll('form')).forEach(function (form) {

        // ?? Skip search form
        if (
          form.classList.contains('search-form') ||
          form.getAttribute('role') === 'search' ||
          form.querySelector('input[name="keys"]') ||
          form.id === 'search-block-form'
        ) {
          return;
        }

        form.addEventListener('submit', function (e) {

          var responseField = form.querySelector('[name^="g-recaptcha-response"]');

          if (!responseField || !responseField.value.trim()) {
            alert('Please complete the reCAPTCHA.');

            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            return false;
          }

        }, true);

      });
    }
  };
})(Drupal, once); */


(function (Drupal, once) {
    Drupal.behaviors.customRecaptchaValidation = {
        attach: function (context) {
            once('recaptchaCheck', context.querySelectorAll('form')).forEach(function (form) {

                // Thermax REDD forms (homepage ask-bar, header popup, /thermax-redd chat)
                // are not webforms and carry no reCAPTCHA, so they are exempt.
                if (form.closest('.redd, .redd-popup, .redd-app')) {
                    return;
                }

                form.addEventListener('submit', function (e) {
                    
                    // Get captcha field inside THIS form
                    var responseField = form.querySelector('[name^="g-recaptcha-response"]');

                    if (!responseField || !responseField.value.trim()) {
                        alert('Please complete the reCAPTCHA.');

                        // 🚫 stop form submit
                        e.preventDefault();

                        // 🚫 stop popup closing
                        e.stopPropagation();
                        e.stopImmediatePropagation();

                        return false;
                    }

                }, true); // <-- IMPORTANT (capture phase)

            });
        }
    };
})(Drupal, once);