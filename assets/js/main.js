/*
	Helios by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

try {
(function($) {

	var	$window = $(window),
		$body = $('body'),
		settings = {

			// Carousels
				carousels: {
					speed: 1.2,
					fadeIn: true,
					fadeDelay: 250
				},

		};

	// Breakpoints.
		breakpoints({
			wide:      [ '1281px',  '1680px' ],
			normal:    [ '961px',   '1280px' ],
			narrow:    [ '841px',   '960px'  ],
			narrower:  [ '737px',   '840px'  ],
			mobile:    [ null,      '736px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

		var heroVideo = document.getElementById('hero-bg-video');
		var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var saveData = navigator.connection && navigator.connection.saveData;

		if (heroVideo && !reduceMotion && !saveData) {
			function playHeroVideo() {
				heroVideo.muted = true;
				heroVideo.playsInline = true;
				var playback = heroVideo.play();
				if (playback && typeof playback.then === 'function') {
					playback.then(function() {
						$(heroVideo).addClass('visible');
					}).catch(function() {
						$(heroVideo).removeClass('visible');
					});
				} else {
					$(heroVideo).addClass('visible');
				}
			}

			if ('IntersectionObserver' in window) {
				var heroObserver = new IntersectionObserver(function(entries) {
					if (entries[0].isIntersecting) {
						playHeroVideo();
					} else {
						heroVideo.pause();
						$(heroVideo).removeClass('visible');
					}
				});
				heroObserver.observe(document.getElementById('header'));
			} else {
				playHeroVideo();
			}
		}

		var contactForm = document.getElementById('contact-form');
		if (contactForm) {
			contactForm.addEventListener('submit', function() {
				var contactStatus = document.getElementById('contact-status');
				if (contactStatus) {
					contactStatus.textContent = 'Check your email app for the prepared message and send it there to complete your enquiry. If no draft opens, use the email link in Get in Touch.';
				}
			});
		}

	// Dropdowns.
		$('#nav > ul').dropotron({
			mode: 'fade',
			speed: 350,
			noOpenerFade: true,
			alignment: 'center'
		});

	// Scrolly.
		$('.scrolly').scrolly({
			speed: reduceMotion ? 0 : 500
		});

	// Nav.
		$('.project-quote').remove();

		// Flatten any legacy nested breakdown lists so each media/text entry is a direct sibling.
		$('.breakdown-list').each(function() {
			var $list = $(this);
			$list.find('.breakdown-list').each(function() {
				var $nested = $(this);
				$nested.children('.breakdown-item').each(function() {
					$list.append(this);
				});
				$nested.remove();
			});
		});

		// Button.
			$(
				'<div id="navButton">' +
					'<a href="#navPanel" class="toggle" aria-label="Open navigation menu"></a>' +
				'</div>'
			)
				.appendTo($body);

		// Panel.
			var $desktopBack = $('.project-nav__link').first();
			if ($desktopBack.length) {
				$desktopBack.text('Back to Portfolio');
			}

			var navPanelContent;
			if ($('#nav').length) {
				navPanelContent = $('#nav').navList();
			} else {
				var $projectMenu = $('.project-nav__menu').first();
				navPanelContent = '';
				$projectMenu.find('a').each(function() {
					var href = this.getAttribute('href');
					var label = $(this).text();
					navPanelContent += '<a class="link depth-0" href="' + href + '">' + label + '</a>';
				});
				var $back = $('.project-nav__link').first();
				if ($back.length) {
					navPanelContent += '<a class="link depth-0 project-nav-mobile-back" href="' + $back.attr('href') + '">' +
						'<span>Back to Portfolio</span></a>';
				}
			}

			$(
				'<div id="navPanel">' +
					'<button type="button" class="nav-panel-close" aria-label="Close navigation menu">&times;</button>' +
					'<nav>' + navPanelContent + '</nav>' +
				'</div>'
			)
				.appendTo($body)
				.panel({
					delay: 500,
					hideOnClick: true,
					hideOnSwipe: true,
					resetScroll: true,
					resetForms: true,
					target: $body,
					visibleClass: 'navPanel-visible'
				});

			$('#navPanel').on('click touchend', '.nav-panel-close', function(event) {
				event.preventDefault();
				event.stopPropagation();
				$body.removeClass('navPanel-visible');
			});

	// Carousels.
		$('.carousel').each(function() {

			var	$t = $(this),
				$forward = $('<span class="forward"></span>'),
				$backward = $('<span class="backward"></span>'),
				$reel = $t.children('.reel'),
				$items = $reel.children('article');

			var	pos = 0,
				leftLimit,
				rightLimit,
				itemWidth,
				reelWidth,
				timerId;

			// Items.
				if (settings.carousels.fadeIn) {

					$items.addClass('loading');

					$t.scrollex({
						mode: 'middle',
						top: '-20vh',
						bottom: '-20vh',
						enter: function() {

							var	timerId,
								limit = $items.length - Math.ceil($window.width() / itemWidth);

							timerId = window.setInterval(function() {
								var x = $items.filter('.loading'), xf = x.first();

								if (x.length <= limit) {

									window.clearInterval(timerId);
									$items.removeClass('loading');
									return;

								}

								xf.removeClass('loading');

							}, settings.carousels.fadeDelay);

						}
					});

				}

			// Main.
				$t._update = function() {
					pos = 0;
					rightLimit = (-1 * reelWidth) + $window.width();
					leftLimit = 0;
					$t._updatePos();
				};

				$t._updatePos = function() { $reel.css('transform', 'translate(' + pos + 'px, 0)'); };

			// Forward.
				$forward
					.appendTo($t)
					.hide()
					.mouseenter(function(e) {
						timerId = window.setInterval(function() {
							pos -= settings.carousels.speed;

							if (pos <= rightLimit)
							{
								window.clearInterval(timerId);
								pos = rightLimit;
							}

							$t._updatePos();
						}, 10);
					})
					.mouseleave(function(e) {
						window.clearInterval(timerId);
					});

			// Backward.
				$backward
					.appendTo($t)
					.hide()
					.mouseenter(function(e) {
						timerId = window.setInterval(function() {
							pos += settings.carousels.speed;

							if (pos >= leftLimit) {

								window.clearInterval(timerId);
								pos = leftLimit;

							}

							$t._updatePos();
						}, 10);
					})
					.mouseleave(function(e) {
						window.clearInterval(timerId);
					});

			// Init.
				$window.on('load', function() {

					reelWidth = $reel[0].scrollWidth;

					if (browser.mobile) {

						$reel
							.css('overflow-y', 'hidden')
							.css('overflow-x', 'scroll')
							.scrollLeft(0);
						$forward.hide();
						$backward.hide();

					}
					else {

						$reel
							.css('overflow', 'visible')
							.scrollLeft(0);
						$forward.show();
						$backward.show();

					}

					$t._update();

					$window.on('resize', function() {
						reelWidth = $reel[0].scrollWidth;
						$t._update();
					}).trigger('resize');

				});

		});

		$(function() {
			// Project image carousels keep one featured image and select it from the thumbnail strip.
			$('.project-image-carousel').each(function() {
				var $carousel = $(this);
				var $featured = $carousel.find('.project-image-carousel__featured img').first();
				var $thumbnails = $carousel.find('.project-image-carousel__thumbnail');
				var activeSlide = $thumbnails.index($thumbnails.filter('.is-active').first());
				var carouselTimer;

				if (!$featured.length || !$thumbnails.length) return;
				if (activeSlide < 0) activeSlide = 0;

				function showSlide(index, restartTimer) {
					var nextIndex = (index + $thumbnails.length) % $thumbnails.length;
					if (nextIndex === activeSlide) return;
					activeSlide = nextIndex;
					var $thumbnail = $thumbnails.eq(activeSlide);
					$featured
						.attr('src', $thumbnail.attr('data-src'))
						.attr('alt', $thumbnail.attr('data-alt') || '');
					$thumbnails.each(function(thumbnailIndex) {
						var isActive = thumbnailIndex === activeSlide;
						$(this).toggleClass('is-active', isActive)
							.attr('aria-pressed', isActive ? 'true' : 'false');
					});

					if (restartTimer) scheduleAutoAdvance();
				}

				function scheduleAutoAdvance() {
					window.clearInterval(carouselTimer);
					if ($thumbnails.length > 1) {
						carouselTimer = window.setInterval(function() {
							showSlide(activeSlide + 1, false);
						}, 5000);
					}
				}

				$carousel.on('click', '.project-image-carousel__thumbnail', function() {
					var index = $thumbnails.index(this);
					showSlide(index, true);
				});
				$carousel.on('mouseenter focusin', function() {
					window.clearInterval(carouselTimer);
				});
				$carousel.on('mouseleave', scheduleAutoAdvance);
				$carousel.on('focusout', function(e) {
					if (!e.relatedTarget || !$.contains(this, e.relatedTarget)) scheduleAutoAdvance();
				});
				showSlide(activeSlide, false);
				scheduleAutoAdvance();
			});

			// Lightbox for galleries and level flows.
			$('body').append('<div id="lightbox-overlay" role="dialog" aria-hidden="true"><button id="lightbox-prev" class="lightbox-control" aria-label="Previous image">‹</button><div id="lightbox-content"></div><button id="lightbox-next" class="lightbox-control" aria-label="Next image">›</button><button id="lightbox-close" aria-label="Close">✕</button></div>');

			var lightboxItems = [];
			var lightboxIndex = 0;
			var lightboxZoom = 1;
			var lightboxPanX = 0;
			var lightboxPanY = 0;
			var lightboxPointers = {};
			var pinchState = null;
			var suppressLightboxClick = false;
			var dragState = { active: false, pointerId: null, media: null, startX: 0, startY: 0, panX: 0, panY: 0, panLimits: null, moved: false };

			function getLightboxSource(element) {
				if (!element || !element.length) return '';
				return (element.attr('data-lightbox-src') || element.attr('data-full-src') || element.attr('data-hires-src') || element.attr('src') || '').trim();
			}

			function stopLightboxDrag() {
				if (dragState.media) $(dragState.media).removeClass('is-dragging');
				dragState = { active: false, pointerId: null, media: null, startX: 0, startY: 0, panX: 0, panY: 0, panLimits: null, moved: false };
			}

			function resetLightboxZoom() {
				stopLightboxDrag();
				lightboxPointers = {};
				pinchState = null;
				lightboxZoom = 1;
				lightboxPanX = 0;
				lightboxPanY = 0;
				var $media = $('#lightbox-content .lightbox-media');
				if ($media.length) {
					$media.removeClass('is-zoomed is-dragging').css('transform', 'translate3d(0px, 0px, 0) scale(1)');
				}
			}

			function getLightboxPanLimits(media) {
				var content = document.getElementById('lightbox-content');
				if (!media || !content) return null;
				return {
					mediaWidth: media.offsetWidth,
					mediaHeight: media.offsetHeight,
					contentWidth: content.clientWidth,
					contentHeight: content.clientHeight
				};
			}

			function clampLightboxPan(media, panLimits) {
				panLimits = panLimits || getLightboxPanLimits(media);
				if (!panLimits) return;
				var maxX = Math.max(0, (panLimits.mediaWidth * lightboxZoom - panLimits.contentWidth) * 0.5);
				var maxY = Math.max(0, (panLimits.mediaHeight * lightboxZoom - panLimits.contentHeight) * 0.5);
				lightboxPanX = Math.max(-maxX, Math.min(maxX, lightboxPanX));
				lightboxPanY = Math.max(-maxY, Math.min(maxY, lightboxPanY));
			}

			function applyLightboxZoom(media, panLimits) {
				if (!media) return;
				if (lightboxZoom <= 1) {
					lightboxZoom = 1;
					lightboxPanX = 0;
					lightboxPanY = 0;
					$(media).removeClass('is-zoomed');
				} else {
					clampLightboxPan(media, panLimits);
					$(media).addClass('is-zoomed');
				}
				media.style.transform = 'translate3d(' + lightboxPanX + 'px, ' + lightboxPanY + 'px, 0) scale(' + lightboxZoom + ')';
			}

			function zoomLightboxAt(media, nextZoom, centerX, centerY) {
				var oldZoom = lightboxZoom;
				lightboxZoom = Math.max(1, Math.min(5, nextZoom));
				var ratio = lightboxZoom / oldZoom;
				lightboxPanX = centerX - (centerX - lightboxPanX) * ratio;
				lightboxPanY = centerY - (centerY - lightboxPanY) * ratio;
				applyLightboxZoom(media);
			}

			function getLightboxMedia(target) {
				var media = target && target.closest ? target.closest('.lightbox-media') : null;
				return media && document.getElementById('lightbox-content').contains(media) ? media : null;
			}

			function captureLightboxPointer(media, event) {
				if (media.setPointerCapture) media.setPointerCapture(event.pointerId);
			}

			function startLightboxDrag(media, event) {
				dragState = {
					active: true,
					pointerId: event.pointerId,
					media: media,
					startX: event.clientX,
					startY: event.clientY,
					panX: lightboxPanX,
					panY: lightboxPanY,
					panLimits: getLightboxPanLimits(media),
					moved: false
				};
				media.classList.add('is-dragging');
			}

			function getPointerDistance(first, second) {
				var dx = second.x - first.x;
				var dy = second.y - first.y;
				return Math.sqrt(dx * dx + dy * dy);
			}

			function getPointerCenter(first, second) {
				return { x: (first.x + second.x) * 0.5, y: (first.y + second.y) * 0.5 };
			}

			function renderLightbox() {
			var $overlay = $('#lightbox-overlay');
			var $content = $('#lightbox-content');
			$content.empty();
			var element = lightboxItems[lightboxIndex];
			if (!element) return;
			var $element = $(element);
			var tag = $element.prop('tagName').toLowerCase();
			var lightboxCaption = $element.attr('data-lightbox-caption');
			var source = getLightboxSource($element);
				
			// Create a wrapper that will be transformed. The caption for images sits inside this wrapper so
			// it remains anchored to the bottom of the media when zooming/panning (it will move with the image).
			if (tag === 'img' || source.match(/\.(png|jpe?g|webp|avif|gif|bmp|svg)$/i)) {
				var $frame = $('<div class="lightbox-media" style="position:relative; display:inline-block;"></div>');
				var $inner = $('<img class="lightbox-inner" alt="" draggable="false">').attr('src', source).attr('alt', $element.attr('alt') || 'Project image');
				$inner.appendTo($frame);
				if (lightboxCaption) {
					$('<p class="lightbox-caption-inside"></p>').text(lightboxCaption).appendTo($frame);
				}
				$frame.appendTo($content);
			} else if (tag === 'video') {
				var $frame = $('<div class="lightbox-media" style="position:relative; display:inline-block;"></div>');
				var $vid = $(element).clone();
				$vid.attr('controls', true).css({width:'100%', height:'auto'}).appendTo($frame);
				if (lightboxCaption) $('<p class="lightbox-caption-inside"></p>').text(lightboxCaption).appendTo($frame);
				$frame.appendTo($content);
			} else if (source.match(/\.mp4$/i)) {
				var $frame = $('<div class="lightbox-media" style="position:relative; display:inline-block;"></div>');
				$('<video controls playsinline>').attr('src', source).appendTo($frame);
				if (lightboxCaption) $('<p class="lightbox-caption-inside"></p>').text(lightboxCaption).appendTo($frame);
				$frame.appendTo($content);
			} else {
				var $frame = $('<div class="lightbox-media" style="position:relative; display:inline-block;"></div>');
				$('<img alt="" draggable="false">').attr('src', source).appendTo($frame);
				if (lightboxCaption) $('<p class="lightbox-caption-inside"></p>').text(lightboxCaption).appendTo($frame);
				$frame.appendTo($content);
			}
				
			// Do not duplicate caption: only add the outer caption when no inside caption exists
			if (lightboxCaption && !$content.find('.lightbox-caption-inside').length) {
				$('<p class="lightbox-caption"></p>').text(lightboxCaption).appendTo($content);
			}
				
			$('#lightbox-prev, #lightbox-next').toggle(lightboxItems.length > 1);
			resetLightboxZoom();
			$overlay.addClass('visible').attr('aria-hidden','false');
						}
			function openLightbox(element) {
				var $element = $(element);
				var $gallery = $element.closest('.project-gallery');
				var collection = $gallery.length
					? $gallery.find('img, video, [data-lightbox-src], [data-full-src], [data-hires-src]').toArray()
					: [$element[0]];
				lightboxItems = collection;
				lightboxIndex = Math.max(0, collection.indexOf($element[0]));
				renderLightbox();
			}

			function moveLightbox(step) {
				if (lightboxItems.length < 2) return;
				lightboxIndex = (lightboxIndex + step + lightboxItems.length) % lightboxItems.length;
				renderLightbox();
			}

			$('.project-gallery img[data-gallery-caption]').each(function() {
				var $image = $(this);
				if ($image.parent().is('figure')) return;
				$image.wrap('<figure class="gallery-figure"></figure>');
				$('<figcaption></figcaption>').text($image.attr('data-gallery-caption')).appendTo($image.parent());
			});

			function closeLightbox() {
				$('#lightbox-overlay').removeClass('visible').attr('aria-hidden','true');
				$('#lightbox-content').empty();
				lightboxZoom = 1;
				lightboxPanX = 0;
				lightboxPanY = 0;
				stopLightboxDrag();
				lightboxPointers = {};
				pinchState = null;
				lightboxIndex = 0;
			}

			// Attach gallery click handlers
			$(document).on('click', '.project-gallery:not(.project-gallery--links) img, .project-gallery:not(.project-gallery--links) video, .project-gallery:not(.project-gallery--links) [data-lightbox-src], .project-gallery:not(.project-gallery--links) [data-full-src], .project-gallery:not(.project-gallery--links) [data-hires-src], .breakdown-item img, .breakdown-item video', function(e){
				e.preventDefault();
				openLightbox($(this));
			});

			$(document).on('click', '.project-image-carousel__featured img', function(e) {
				e.preventDefault();
				openLightbox($(this));
			});

			// Close handlers
			$(document).on('click', '#lightbox-close, #lightbox-overlay', function(e){
				if (e.target.id === 'lightbox-overlay' || e.target.id === 'lightbox-close') closeLightbox();
			});
			$(document).on('click', '#lightbox-prev', function() { moveLightbox(-1); });
			$(document).on('click', '#lightbox-next', function() { moveLightbox(1); });
			$(document).on('keyup', function(e){
				if (e.key === 'Escape') closeLightbox();
				if ($('#lightbox-overlay').hasClass('visible') && e.key === 'ArrowLeft') moveLightbox(-1);
				if ($('#lightbox-overlay').hasClass('visible') && e.key === 'ArrowRight') moveLightbox(1);
			});

			document.addEventListener('pointerdown', function() {
				suppressLightboxClick = false;
			}, true);
			document.addEventListener('click', function(event) {
				if (!suppressLightboxClick) return;
				suppressLightboxClick = false;
				if (event.detail === 0) return;
				var overlay = document.getElementById('lightbox-overlay');
				if (overlay && overlay.classList.contains('visible')) {
					event.preventDefault();
					event.stopImmediatePropagation();
				}
			}, true);

			var lightboxContent = document.getElementById('lightbox-content');
			lightboxContent.addEventListener('wheel', function(event) {
				var media = getLightboxMedia(event.target);
				if (!media) return;
				event.preventDefault();
				var rect = lightboxContent.getBoundingClientRect();
				var cursorX = event.clientX - (rect.left + rect.width * 0.5);
				var cursorY = event.clientY - (rect.top + rect.height * 0.5);
				zoomLightboxAt(media, lightboxZoom * (event.deltaY < 0 ? 1.12 : 0.89), cursorX, cursorY);
			}, { passive: false });

			$(document).on('dblclick', '#lightbox-content .lightbox-media', function(e) {
				e.preventDefault();
				resetLightboxZoom();
			});

			lightboxContent.addEventListener('dragstart', function(event) {
				if (getLightboxMedia(event.target)) event.preventDefault();
			});

			lightboxContent.addEventListener('pointerdown', function(event) {
				var media = getLightboxMedia(event.target);
				if (!media || (event.pointerType === 'mouse' && event.button !== 0)) return;
				if (event.pointerType === 'touch') {
					lightboxPointers[event.pointerId] = { x: event.clientX, y: event.clientY, media: media };
					captureLightboxPointer(media, event);
					var pointerIds = Object.keys(lightboxPointers);
					if (pointerIds.length === 2 && lightboxPointers[pointerIds[0]].media === media && lightboxPointers[pointerIds[1]].media === media) {
						stopLightboxDrag();
						var first = lightboxPointers[pointerIds[0]];
						var second = lightboxPointers[pointerIds[1]];
						var center = getPointerCenter(first, second);
						var rect = lightboxContent.getBoundingClientRect();
						pinchState = {
							pointerIds: pointerIds,
							distance: Math.max(1, getPointerDistance(first, second)),
							zoom: lightboxZoom,
							panX: lightboxPanX,
							panY: lightboxPanY,
							centerX: center.x - (rect.left + rect.width * 0.5),
							centerY: center.y - (rect.top + rect.height * 0.5),
							contentCenterX: rect.left + rect.width * 0.5,
							contentCenterY: rect.top + rect.height * 0.5,
							panLimits: getLightboxPanLimits(media),
							media: media,
							moved: false
						};
					} else if (pointerIds.length === 1 && lightboxZoom > 1) {
						startLightboxDrag(media, event);
					}
					event.preventDefault();
					return;
				}
				if (lightboxZoom <= 1) return;
				startLightboxDrag(media, event);
				captureLightboxPointer(media, event);
				event.preventDefault();
			});

			document.addEventListener('pointermove', function(event) {
				var pointer = lightboxPointers[event.pointerId];
				if (pointer) {
					pointer.x = event.clientX;
					pointer.y = event.clientY;
				}
				if (pinchState && pinchState.pointerIds.indexOf(String(event.pointerId)) !== -1) {
					var first = lightboxPointers[pinchState.pointerIds[0]];
					var second = lightboxPointers[pinchState.pointerIds[1]];
					if (!first || !second) return;
					var center = getPointerCenter(first, second);
					var centerX = center.x - pinchState.contentCenterX;
					var centerY = center.y - pinchState.contentCenterY;
					var distance = getPointerDistance(first, second);
					if (Math.abs(distance - pinchState.distance) > 2
						|| Math.abs(centerX - pinchState.centerX) + Math.abs(centerY - pinchState.centerY) > 2) {
						pinchState.moved = true;
						suppressLightboxClick = true;
					}
					var nextZoom = pinchState.zoom * distance / pinchState.distance;
					var ratio = Math.max(1, Math.min(5, nextZoom)) / pinchState.zoom;
					lightboxZoom = Math.max(1, Math.min(5, nextZoom));
					lightboxPanX = centerX - (pinchState.centerX - pinchState.panX) * ratio;
					lightboxPanY = centerY - (pinchState.centerY - pinchState.panY) * ratio;
					applyLightboxZoom(pinchState.media, pinchState.panLimits);
					event.preventDefault();
					return;
				}
				if (!dragState.active || event.pointerId !== dragState.pointerId) return;
				var dx = event.clientX - dragState.startX;
				var dy = event.clientY - dragState.startY;
				if (Math.abs(dx) + Math.abs(dy) > 2) {
					dragState.moved = true;
					suppressLightboxClick = true;
				}
				lightboxPanX = dragState.panX + dx;
				lightboxPanY = dragState.panY + dy;
				applyLightboxZoom(dragState.media, dragState.panLimits);
				event.preventDefault();
			});

			function endLightboxPointer(event) {
				if (lightboxPointers[event.pointerId]) delete lightboxPointers[event.pointerId];
				if (pinchState && pinchState.pointerIds.indexOf(String(event.pointerId)) !== -1) {
					if (pinchState.moved) suppressLightboxClick = true;
					pinchState = null;
					stopLightboxDrag();
					var remainingIds = Object.keys(lightboxPointers);
					if (remainingIds.length === 1 && lightboxZoom > 1) {
						var remaining = lightboxPointers[remainingIds[0]];
						startLightboxDrag(remaining.media, {
							pointerId: Number(remainingIds[0]),
							clientX: remaining.x,
							clientY: remaining.y
						});
					}
				} else if (dragState.active && event.pointerId === dragState.pointerId) {
					if (dragState.moved) suppressLightboxClick = true;
					stopLightboxDrag();
				}
			}

			document.addEventListener('pointerup', endLightboxPointer);
			document.addEventListener('pointercancel', endLightboxPointer);
			document.addEventListener('lostpointercapture', endLightboxPointer);
			window.addEventListener('blur', function() {
				stopLightboxDrag();
				lightboxPointers = {};
				pinchState = null;
			});

			function configureProjectVideo($video) {
				// $video is jQuery object for a <video> element. Read HTML attributes to control behaviour.
				var el = $video.get(0);
				if (!el) return;
				// Read data attributes (editable from HTML)
				var dataAutoplay = $video.attr('data-autoplay');
				var autoplay = (typeof dataAutoplay !== 'undefined') && (String(dataAutoplay).toLowerCase() === 'true');
				var dataVolume = $video.attr('data-volume');
				var volume = (typeof dataVolume !== 'undefined') ? Math.max(0, Math.min(1, parseFloat(dataVolume))) : 0.2;
				if (isNaN(volume)) volume = 0.2;
				// Apply base attributes
				el.loop = el.hasAttribute('loop');
				el.playsInline = true;
				el.controls = true;
				el.preload = 'none';
				el.volume = volume;
				el.muted = false;
				// Expose attributes so markup reflects state
				$video.attr('data-autoplay', autoplay ? 'true' : 'false');
				$video.attr('data-volume', volume);
			}

			function setupCinematicVideo() {
				$('.project-page .project-shell').each(function() {
					var $shell = $(this);
					var $existing = $shell.find('.cinematic-video').first();
					var pageVideo = $shell.attr('data-cinematic-video') || $('body').attr('data-cinematic-video');
					if ($existing.length) {
						var src = $existing.attr('data-cinematic-video') || $existing.find('video').attr('src');
						if (src && !$existing.find('video').length) {
							var $v = $('<video class="project-video" controls playsinline></video>').attr('src', src).appendTo($existing);
							configureProjectVideo($v);
						}
						else if ($existing.find('video').length) {
							configureProjectVideo($existing.find('video'));
						}
						return;
					}
					if (!pageVideo) return;
					var $section = $('<section class="project-section cinematic-video" data-cinematic-video="' + pageVideo + '"><div class="project-section__header"><h2>Cinematic Video</h2><p>Project cinematic presentation.</p></div><video class="project-video" controls playsinline></video></section>');
					$section.find('video').attr('src', pageVideo);
					// Allow page-level defaults for autoplay/volume via data attributes on the shell or body
					var pageAutoplay = $shell.attr('data-cinematic-autoplay') || $('body').attr('data-cinematic-autoplay') || 'false';
					var pageVolume = $shell.attr('data-cinematic-volume') || $('body').attr('data-cinematic-volume') || '0.2';
					$section.find('video').attr('data-autoplay', pageAutoplay).attr('data-volume', pageVolume);
					$section.insertAfter($shell.find('#overview'));
					configureProjectVideo($section.find('video'));
				});
			}

			setupCinematicVideo();

			// Configure any existing .project-video tags that are already present in HTML
			$('.project-video').each(function(){ configureProjectVideo($(this)); });

			// Autoplay only opted-in project videos while they are visible.
			var autoplayVideoObserver = ('IntersectionObserver' in window)
				? new IntersectionObserver(function(entries) {
					entries.forEach(function(entry) {
						var video = entry.target;
						if (entry.isIntersecting) {
							var playback = video.play();
							if (playback && typeof playback.catch === 'function') {
								playback.catch(function() {
									video.muted = true;
									video.play().catch(function() {});
								});
							}
						} else {
							video.pause();
						}
					});
				}, { rootMargin: '120px 0px' })
				: null;

			$('.project-video[data-autoplay="true"]').each(function() {
				if (autoplayVideoObserver) autoplayVideoObserver.observe(this);
			});

			function setRevealOpen(item, isOpen) {
				var $item = $(item);
				var body = $item.find('.reveal-body').first().get(0);
				var button = $item.find('.reveal-header').first().get(0);
				if (!body || !button || $item.hasClass('open') === isOpen) return;

				if (isOpen) {
					$item.addClass('open');
					body.inert = false;
					body.removeAttribute('inert');
					body.setAttribute('aria-hidden', 'false');
					button.setAttribute('aria-expanded', 'true');
					window.requestAnimationFrame(function() {
						if ($item.hasClass('open')) body.style.maxHeight = body.scrollHeight + 'px';
					});
				} else {
					body.style.maxHeight = body.scrollHeight + 'px';
					$item.removeClass('open');
					body.inert = true;
					body.setAttribute('inert', '');
					body.setAttribute('aria-hidden', 'true');
					button.setAttribute('aria-expanded', 'false');
					window.requestAnimationFrame(function() {
						body.style.maxHeight = '0px';
					});
				}
			}

			$('.reveal-item').each(function() {
				var body = $(this).find('.reveal-body').first().get(0);
				if (body && !$(this).hasClass('open')) {
					body.inert = true;
					body.setAttribute('inert', '');
					body.setAttribute('aria-hidden', 'true');
					body.style.maxHeight = '0px';
				}
			});

			$(document).on('transitionend', '.reveal-body', function(event) {
				if (event.originalEvent.propertyName === 'max-height' && $(this).closest('.reveal-item').hasClass('open')) {
					this.style.maxHeight = 'none';
				}
			});

			// Click-to-toggle remains available to keyboard and touch users.
			$(document).on('click', '.reveal-accordion .reveal-header', function(e){
				var item = $(this).closest('.reveal-item').get(0);
				if (!item) return;
				setRevealOpen(item, !$(item).hasClass('open'));
			});


			$('.project-page .project-shell').each(function() {
				if ($(this).find('.project-footer').length) return;
				$('<footer class="project-footer"><a class="button" href="index.html">Back to Portfolio</a></footer>').appendTo(this);
			});

			// Merge overview and key details into one project container.
			var projectConfig = {
				'project-city.html': { showArtStationLink: true },
				'rogue-directive-genesis.html': { showArtStationLink: true },
				'reveal-the-past.html': { showArtStationLink: false },
				'please-wave-back.html': { showArtStationLink: false },
				'between-two-crowns.html': { showArtStationLink: false },
				'post-apocalyptic-rome.html': { showArtStationLink: false },
				'philippines-lyra.html': { showArtStationLink: false },
				'props.html': { showArtStationLink: true },
				'props-carnival-ticket-booth.html': { showArtStationLink: true },
				'props-sci-fi-bio-vat.html': { showArtStationLink: false },
				'props-radio.html': { showArtStationLink: false },
				'props-walkman.html': { showArtStationLink: false }
			};
			var pageName = window.location.pathname.split('/').pop() || 'index.html';
			var currentProject = projectConfig[pageName] || null;

			$('#overview .project-grid').each(function() {
				var $grid = $(this);
				if ($grid.closest('.project-overview-unified').length) return;

				var $cards = $grid.children('.project-card, aside.project-card');
				var $aside = $cards.filter('aside.project-card').first();
				if (!$cards.length) return;

				var $unified = $('<div class="project-overview-unified"></div>');
				$cards.each(function() {
					$(this).removeClass('project-card project-card--feature').addClass('project-overview__part');
					if (this === $aside.get(0)) {
						$(this).addClass('project-overview__key-details');
						$(this).find('h3').first().text('KEY DETAILS');
					}
					$unified.append(this);
				});
				$grid.replaceWith($unified);

				if (currentProject && currentProject.showArtStationLink && !$unified.find('.overview-artstation').length) {
					$('<a class="overview-artstation" href="https://www.artstation.com/zakbrown" target="_blank" rel="noreferrer" aria-label="View Zak Brown on ArtStation"><span class="icon brands fa-artstation" aria-hidden="true"></span></a>')
						.appendTo($unified);
				}

				if (pageName === 'reveal-the-past.html') {
					var $revealLink = $('.project-hero .external-link-icons').first();
					if ($revealLink.length && !$unified.find('.external-link-icons').length) {
						$revealLink.appendTo($unified);
					}
				}
			});
		});
		})(jQuery);
} catch (e) { console.error('main.js error', e); }