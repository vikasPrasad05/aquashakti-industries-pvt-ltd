(function( $ ) {
	$.fn.ProjectsPortfolio = function(qs) {
		var $container = $(this);
		var $form = $container.find('form[name="frmProjectsPortfolio"]').first();
		var $listing = $container.find(".pm-projects-listing");

		if($.QueryString["search"]=="1") {
			ScrollToAnchor("#results");
		}

		if ($listing.length) {
			$listing.BA_LoadMore({
				enablePagination: true, 
				paginationItemLabel: "projects",
				paginationBlockClass: "mb", 
				ajaxCallBack: function(p){
					$listing.find(".pm-item[data-page="+p+"][data-hover-block]").each(function(){$(this).BlockHover();});
				}
			});
		}

		$form.submit(function(){
			$form.Form_BeforeSubmit();
		});

		$form.find("select").on('change', function(sumo) {
			$form.submit();
		});

		$container.find(".d-none").removeClass("d-none");

	}
})(jQuery);

$(document).ready(function(){
	$("#page-wrap").ProjectsPortfolio();
});
