(function ($, Drupal, once) {
  Drupal.behaviors.customSearchAutocomplete = {
    attach: function (context, settings) {
      // The once() function is now part of Drupal core and is not a jQuery plugin.
      once('custom-search-autocomplete', '#global-search-input', context).forEach(function (inputElement) {
        var $input = $(inputElement);
        var $wrapper = $('#search-suggestions-wrapper', context);
        var $searchResultsContainer = $('.autocomplete-results', $wrapper);
        var $searchResultsList = $('.search-results-list', $searchResultsContainer);
        var $popularSearches = $('.popular-searches-container', $wrapper);
        var autocompletePath = $input.data('autocomplete-path');
        var xhr;

        if (!autocompletePath || !$wrapper.length) {
          console.warn('Custom search autocomplete could not be initialized. Check for autocomplete path and wrapper element.');
          return;
        }

        $input.on('input', function () {
          var query = $(this).val();

          if (xhr) {
            xhr.abort();
          }

          if (query.length < 3) { // Minimum characters to trigger search
            $searchResultsContainer.hide();
            $popularSearches.show();
            $searchResultsList.empty();
            return;
          }

          $popularSearches.hide();
          $searchResultsContainer.show();
          $searchResultsList.html('<li>Loading...</li>');

          xhr = $.ajax({
            url: autocompletePath + '?q=' + encodeURIComponent(query),
            dataType: 'json',
            success: function (data) {
  $searchResultsList.empty();
  if (data.length > 0) {
    $.each(data, function (index, item) {
      // Create a list item
      var $li = $('<li class="autocomplete-item"></li>');
      
      // Create an anchor tag using the URL and Label from your JSON
      // We use .html() because your label contains the Drupal theme debug comments
      var $link = $('<a href="' + item.url + '"></a>').html(item.label);
      
      $li.append($link);
      $searchResultsList.append($li);
    });
  } else {
    $searchResultsList.html('<li>No results found.</li>');
  }
},
            error: function (jqXHR, textStatus) {
              if (textStatus !== 'abort') {
                $searchResultsList.html('<li>Error fetching results.</li>');
              }
            }
          });
        });

        // Also handle clearing the input or pressing escape
        $input.on('keyup', function(e) {
            if (e.key === 'Escape' || $(this).val() === '') {
                $searchResultsContainer.hide();
                $popularSearches.show();
                $searchResultsList.empty();
                if (xhr) {
                    xhr.abort();
                }
            }
        });

        // When search overlay is closed, reset the state
        $('.SearchClose', context).on('click', function() {
            $input.val('');
            $searchResultsContainer.hide();
            $popularSearches.show();
            $searchResultsList.empty();
            if (xhr) {
                xhr.abort();
            }
        });
      });
    }
  };

    jQuery('.SearchBt').on('click', function(){
    jQuery('.SearchCards').submit();
  })
})(jQuery, Drupal, once);
