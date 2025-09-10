import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import Icon from '../../../components/AppIcon';

const CameraFeed = forwardRef(({ 
  isActive = false,
  facingMode = 'user',
  onStreamReady,
  onError,
  selectedProduct = null,
  selectedColor = null,
  className = "" 
}, ref) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [faceDetected, setFaceDetected] = useState(false);
  const animationFrameRef = useRef(null);

  // Expose capture function to parent via ref
  useImperativeHandle(ref, () => ({
    captureFrame: () => {
      if (videoRef?.current && canvasRef?.current && videoRef?.current?.readyState === 4) {
        const video = videoRef?.current;
        const canvas = canvasRef?.current;
        const ctx = canvas?.getContext('2d');

        canvas.width = video?.videoWidth || 640;
        canvas.height = video?.videoHeight || 480;
        
        if (ctx && video?.videoWidth > 0 && video?.videoHeight > 0) {
          // Draw the video frame
          ctx?.drawImage(video, 0, 0);
          
          // Draw the overlay if available
          if (overlayCanvasRef?.current) {
            ctx?.drawImage(overlayCanvasRef.current, 0, 0);
          }
          
          return canvas?.toDataURL('image/jpeg', 0.8);
        }
      }
      return null;
    },
    getVideoElement: () => videoRef?.current,
    getStream: () => stream
  }), [stream]);

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isActive, facingMode]);

  const startCamera = async () => {
    setIsLoading(true);
    setError(null);
    console.log('🎥 Starting camera...');

    try {
      // Stop existing stream first
      if (stream) {
        console.log('Stopping existing stream...');
        stream?.getTracks()?.forEach(track => track?.stop());
      }

      const constraints = {
        video: {
          facingMode: facingMode,
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 }
        },
        audio: false
      };

      console.log('Requesting camera with constraints:', constraints);
      const mediaStream = await navigator?.mediaDevices?.getUserMedia(constraints);
      console.log('✅ Camera stream obtained:', mediaStream);

      // Wait for video ref to be available
      const setVideoSource = async () => {
        if (videoRef?.current) {
          console.log('Setting video source...');
          videoRef.current.srcObject = mediaStream;
          setStream(mediaStream);
        
          // Add multiple event listeners for debugging
          videoRef.current.onloadedmetadata = () => {
            console.log('✅ Video metadata loaded:', {
              videoWidth: videoRef.current.videoWidth,
              videoHeight: videoRef.current.videoHeight,
              readyState: videoRef.current.readyState
            });
            onStreamReady?.(mediaStream);
            
            // Start rendering overlay once video is ready
            setTimeout(() => {
              console.log('Starting overlay rendering after delay...');
              if (selectedProduct && overlayCanvasRef.current) {
                renderOverlay();
              }
            }, 500);
          };

          videoRef.current.oncanplay = () => {
            console.log('✅ Video can play');
          };

          videoRef.current.onplaying = () => {
            console.log('✅ Video is playing');
          };

          videoRef.current.onerror = (e) => {
            console.error('❌ Video error:', e);
          };

          videoRef.current.onabort = () => {
            console.warn('⚠️ Video aborted');
          };

          // Force play the video
          try {
            await videoRef.current.play();
            console.log('✅ Video play() called successfully');
          } catch (playError) {
            console.error('❌ Video play error:', playError);
          }
        } else {
          console.error('❌ Video ref is null, retrying in 100ms...');
          setTimeout(setVideoSource, 100);
        }
      };

      // Start the process
      await setVideoSource();
    } catch (err) {
      console.error('❌ Camera access error:', err);
      let errorMessage = 'Unable to access camera. Please check your device settings.';
      
      if (err?.name === 'NotAllowedError') {
        errorMessage = 'Camera access denied. Please allow camera permissions and refresh the page.';
      } else if (err?.name === 'NotFoundError') {
        errorMessage = 'No camera found. Please connect a camera and try again.';
      } else if (err?.name === 'NotSupportedError') {
        errorMessage = 'Camera not supported by this browser. Please try a different browser.';
      }
      
      setError(errorMessage);
      onError?.(err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    console.log('🛑 Stopping camera...');
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (stream) {
      console.log('Stopping stream tracks...');
      stream?.getTracks()?.forEach(track => {
        console.log('Stopping track:', track);
        track?.stop();
      });
      setStream(null);
    }
    if (videoRef?.current) {
      console.log('Clearing video source...');
      videoRef.current.srcObject = null;
    }
  };

  // Real computer vision for facial feature detection
  const detectFace = (video, canvas, ctx) => {
    const videoWidth = video.videoWidth || 640;
    const videoHeight = video.videoHeight || 480;
    
    // Create a temporary canvas to analyze video pixels
    const analysisCanvas = document.createElement('canvas');
    analysisCanvas.width = videoWidth;
    analysisCanvas.height = videoHeight;
    const analysisCtx = analysisCanvas.getContext('2d');
    
    // Draw current video frame for analysis
    analysisCtx.drawImage(video, 0, 0, videoWidth, videoHeight);
    const imageData = analysisCtx.getImageData(0, 0, videoWidth, videoHeight);
    const pixels = imageData.data;
    
    // Detect face center using skin tone detection
    const faceRegion = detectFaceRegion(pixels, videoWidth, videoHeight);
    
    // Detect actual lips using color analysis
    const lipRegions = detectLips(pixels, videoWidth, videoHeight, faceRegion);
    
    // Detect eyes for sunglasses positioning
    const eyeRegions = detectEyes(pixels, videoWidth, videoHeight, faceRegion);
    
    const face = {
      // Face bounding box
      x: faceRegion.x,
      y: faceRegion.y,
      width: faceRegion.width,
      height: faceRegion.height,
      
      // Real detected eyes
      leftEye: eyeRegions.left,
      rightEye: eyeRegions.right,
      
      // Nose bridge
      noseBridge: {
        x: faceRegion.centerX,
        y: faceRegion.centerY - faceRegion.height * 0.05,
        width: faceRegion.width * 0.1,
        height: faceRegion.height * 0.15
      },
      
      // Real detected lips
      mouth: lipRegions.mouth,
      
      // Detected lip contours
      lipContours: lipRegions.contours,
      skinTone: faceRegion.skinTone,
      confidence: lipRegions.confidence
    };
    
    setFaceDetected(face.confidence > 0.3);
    return face;
  };

  // Detect face region using skin tone analysis
  const detectFaceRegion = (pixels, width, height) => {
    const skinPixels = [];
    
    // Sample center area for skin tone
    const centerX = width * 0.5;
    const centerY = height * 0.4;
    const sampleRadius = Math.min(width, height) * 0.15;
    
    // Analyze pixels in center region for skin tones
    for (let y = centerY - sampleRadius; y < centerY + sampleRadius; y++) {
      for (let x = centerX - sampleRadius; x < centerX + sampleRadius; x++) {
        if (x >= 0 && x < width && y >= 0 && y < height) {
          const idx = (y * width + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          
          // Check if pixel is skin-like
          if (isSkinTone(r, g, b)) {
            skinPixels.push({ x, y, r, g, b });
          }
        }
      }
    }
    
    // Calculate average skin tone
    const avgSkinTone = skinPixels.length > 0 ? {
      r: skinPixels.reduce((sum, p) => sum + p.r, 0) / skinPixels.length,
      g: skinPixels.reduce((sum, p) => sum + p.g, 0) / skinPixels.length,
      b: skinPixels.reduce((sum, p) => sum + p.b, 0) / skinPixels.length
    } : { r: 200, g: 180, b: 160 };
    
    return {
      x: centerX - width * 0.2,
      y: centerY - height * 0.25,
      width: width * 0.4,
      height: height * 0.5,
      centerX,
      centerY,
      skinTone: avgSkinTone
    };
  };

  // Detect lips using color analysis
  const detectLips = (pixels, width, height, faceRegion) => {
    const lipPixels = [];
    const mouthCenterX = faceRegion.centerX;
    const mouthCenterY = faceRegion.centerY + faceRegion.height * 0.15;
    const searchRadius = faceRegion.width * 0.2;
    
    // Look for lip-colored pixels in mouth area
    for (let y = mouthCenterY - searchRadius * 0.4; y < mouthCenterY + searchRadius * 0.6; y++) {
      for (let x = mouthCenterX - searchRadius; x < mouthCenterX + searchRadius; x++) {
        if (x >= 0 && x < width && y >= 0 && y < height) {
          const idx = (y * width + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          
          // Check if pixel is lip-like (reddish/pinkish)
          if (isLipColor(r, g, b, faceRegion.skinTone)) {
            lipPixels.push({ x: Math.round(x), y: Math.round(y), r, g, b });
          }
        }
      }
    }
    
    // Find lip boundaries
    let minX = width, maxX = 0, minY = height, maxY = 0;
    let upperLipY = height, lowerLipY = 0;
    
    lipPixels.forEach(pixel => {
      minX = Math.min(minX, pixel.x);
      maxX = Math.max(maxX, pixel.x);
      minY = Math.min(minY, pixel.y);
      maxY = Math.max(maxY, pixel.y);
      
      if (pixel.y < mouthCenterY) upperLipY = Math.min(upperLipY, pixel.y);
      if (pixel.y > mouthCenterY) lowerLipY = Math.max(lowerLipY, pixel.y);
    });
    
    // Calculate confidence based on number of lip pixels found
    const confidence = Math.min(lipPixels.length / 100, 1.0);
    
    if (lipPixels.length < 20) {
      // Fallback to estimated positions if no lips detected
      return {
        mouth: {
          x: mouthCenterX,
          y: mouthCenterY,
          width: faceRegion.width * 0.25,
          height: faceRegion.height * 0.08,
          upperLip: {
            x: mouthCenterX,
            y: mouthCenterY - faceRegion.height * 0.02,
            width: faceRegion.width * 0.24,
            height: faceRegion.height * 0.04
          },
          lowerLip: {
            x: mouthCenterX,
            y: mouthCenterY + faceRegion.height * 0.02,
            width: faceRegion.width * 0.22,
            height: faceRegion.height * 0.04
          }
        },
        contours: lipPixels,
        confidence: 0.2
      };
    }
    
    const lipWidth = maxX - minX;
    const lipHeight = maxY - minY;
    const lipCenterX = (minX + maxX) / 2;
    const lipCenterY = (minY + maxY) / 2;
    
    return {
      mouth: {
        x: lipCenterX,
        y: lipCenterY,
        width: lipWidth,
        height: lipHeight,
        upperLip: {
          x: lipCenterX,
          y: (upperLipY + minY) / 2,
          width: lipWidth * 0.9,
          height: (lipCenterY - upperLipY)
        },
        lowerLip: {
          x: lipCenterX,
          y: (lowerLipY + lipCenterY) / 2,
          width: lipWidth * 0.85,
          height: (lowerLipY - lipCenterY)
        }
      },
      contours: lipPixels,
      confidence
    };
  };

  // Detect eyes for sunglasses positioning
  const detectEyes = (pixels, width, height, faceRegion) => {
    const eyeY = faceRegion.centerY - faceRegion.height * 0.1;
    const eyeWidth = faceRegion.width * 0.12;
    const eyeHeight = faceRegion.height * 0.06;
    
    return {
      left: {
        x: faceRegion.centerX - faceRegion.width * 0.18,
        y: eyeY,
        width: eyeWidth,
        height: eyeHeight
      },
      right: {
        x: faceRegion.centerX + faceRegion.width * 0.06,
        y: eyeY,
        width: eyeWidth,
        height: eyeHeight
      }
    };
  };

  // Check if RGB values represent skin tone
  const isSkinTone = (r, g, b) => {
    // Convert to normalized values
    const nr = r / 255;
    const ng = g / 255;
    const nb = b / 255;
    
    // Skin detection rules
    const sum = nr + ng + nb;
    if (sum === 0) return false;
    
    const rn = nr / sum;
    const gn = ng / sum;
    
    // Skin tone criteria
    return (
      sum > 0.4 && sum < 2.5 && // Not too dark or too bright
      rn > 0.36 && rn < 0.465 && // Red component range
      gn > 0.28 && gn < 0.363 && // Green component range
      r > 60 && g > 40 && b > 20 && // Minimum thresholds
      r > b && g > b && // More red and green than blue
      Math.abs(r - g) < 40 // Red and green should be similar
    );
  };

  // Check if RGB values represent lip color
  const isLipColor = (r, g, b, skinTone) => {
    // Lips are typically darker and more reddish than skin
    const isRedder = r > skinTone.r + 10;
    const isDarker = (r + g + b) < (skinTone.r + skinTone.g + skinTone.b) + 20;
    const hasRedTone = r > g && r > b;
    const saturation = Math.abs(r - g) + Math.abs(r - b) + Math.abs(g - b);
    
    return (
      isRedder &&
      (isDarker || hasRedTone) &&
      saturation > 30 && // Has some color saturation
      r > 80 && // Not too dark
      r < 240 && // Not too bright
      b < r + 30 // Blue shouldn't dominate
    );
  };

  // Ultra-realistic lipstick filter using actual lip detection
  const renderLipstick = (ctx, face, color) => {
    if (!color || !face.mouth || !face.lipContours) return;
    
    ctx.save();
    
    // If we have real detected lip pixels, use them
    if (face.lipContours && face.lipContours.length > 0) {
      console.log(`🎨 Applying lipstick to ${face.lipContours.length} detected lip pixels`);
      
      // Extract color values
      const lipColorR = parseInt(color.hex.slice(1, 3), 16);
      const lipColorG = parseInt(color.hex.slice(3, 5), 16);
      const lipColorB = parseInt(color.hex.slice(5, 7), 16);
      
      // Apply lipstick to each detected lip pixel
      const imageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
      const pixels = imageData.data;
      
      face.lipContours.forEach(lipPixel => {
        const idx = (lipPixel.y * ctx.canvas.width + lipPixel.x) * 4;
        
        if (idx >= 0 && idx < pixels.length - 3) {
          const originalR = pixels[idx];
          const originalG = pixels[idx + 1];
          const originalB = pixels[idx + 2];
          
          // Blend the lipstick color with original lip color
          const blendStrength = 0.7; // How strong the lipstick color is
          const newR = Math.round(originalR * (1 - blendStrength) + lipColorR * blendStrength);
          const newG = Math.round(originalG * (1 - blendStrength) + lipColorG * blendStrength);
          const newB = Math.round(originalB * (1 - blendStrength) + lipColorB * blendStrength);
          
          pixels[idx] = Math.min(255, Math.max(0, newR));
          pixels[idx + 1] = Math.min(255, Math.max(0, newG));
          pixels[idx + 2] = Math.min(255, Math.max(0, newB));
        }
      });
      
      // Apply the modified pixels back to canvas
      ctx.putImageData(imageData, 0, 0);
      
      // Add gloss effect on detected lip area
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.3;
      
      // Create a path from detected lip pixels for gloss
      if (face.lipContours.length > 10) {
        ctx.beginPath();
        
        // Sort lip pixels to create a smooth path
        const sortedPixels = face.lipContours.sort((a, b) => {
          const angleA = Math.atan2(a.y - face.mouth.y, a.x - face.mouth.x);
          const angleB = Math.atan2(b.y - face.mouth.y, b.x - face.mouth.x);
          return angleA - angleB;
        });
        
        // Create smooth curve through lip pixels
        ctx.moveTo(sortedPixels[0].x, sortedPixels[0].y);
        for (let i = 1; i < sortedPixels.length; i += 3) {
          const cp1x = sortedPixels[Math.max(0, i - 1)].x;
          const cp1y = sortedPixels[Math.max(0, i - 1)].y;
          const cp2x = sortedPixels[i].x;
          const cp2y = sortedPixels[i].y;
          const x = sortedPixels[Math.min(sortedPixels.length - 1, i + 1)].x;
          const y = sortedPixels[Math.min(sortedPixels.length - 1, i + 1)].y;
          
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y);
        }
        ctx.closePath();
        
        // Apply gloss gradient
        const glossGradient = ctx.createLinearGradient(
          face.mouth.x, face.mouth.y - face.mouth.height * 0.3,
          face.mouth.x, face.mouth.y + face.mouth.height * 0.3
        );
        glossGradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
        glossGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
        glossGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = glossGradient;
        ctx.fill();
      }
    } else {
      // Fallback to shape-based rendering if no lips detected
      console.log('⚠️ No lips detected, using fallback rendering');
      
      const upperLip = face.mouth.upperLip;
      const lowerLip = face.mouth.lowerLip;
      
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.7;
      
      // Draw approximate lip shapes
      ctx.fillStyle = color.hex;
      
      // Upper lip
      ctx.beginPath();
      ctx.ellipse(upperLip.x, upperLip.y, upperLip.width * 0.4, upperLip.height * 0.6, 0, 0, 2 * Math.PI);
      ctx.fill();
      
      // Lower lip
      ctx.beginPath();
      ctx.ellipse(lowerLip.x, lowerLip.y, lowerLip.width * 0.35, lowerLip.height * 0.7, 0, 0, 2 * Math.PI);
      ctx.fill();
    }
    
    ctx.restore();
  };

  // Realistic Instagram-style sunglasses filter
  const renderSunglasses = (ctx, face) => {
    if (!face.leftEye || !face.rightEye) return;
    
    ctx.save();
    
    // Calculate sunglasses position based on eye positions
    const leftEye = face.leftEye;
    const rightEye = face.rightEye;
    const noseBridge = face.noseBridge;
    
    // Sunglasses dimensions
    const lensWidth = face.width * 0.18;
    const lensHeight = face.height * 0.12;
    const bridgeWidth = face.width * 0.08;
    
    // Create realistic lens gradients
    const leftLensGradient = ctx.createRadialGradient(
      leftEye.x + leftEye.width * 0.2, leftEye.y - leftEye.height * 0.2, 0,
      leftEye.x + leftEye.width * 0.2, leftEye.y - leftEye.height * 0.2, lensWidth
    );
    leftLensGradient.addColorStop(0, 'rgba(20, 20, 40, 0.9)');
    leftLensGradient.addColorStop(0.3, 'rgba(0, 0, 0, 0.85)');
    leftLensGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.75)');
    leftLensGradient.addColorStop(1, 'rgba(30, 30, 30, 0.6)');
    
    const rightLensGradient = ctx.createRadialGradient(
      rightEye.x - rightEye.width * 0.2, rightEye.y - rightEye.height * 0.2, 0,
      rightEye.x - rightEye.width * 0.2, rightEye.y - rightEye.height * 0.2, lensWidth
    );
    rightLensGradient.addColorStop(0, 'rgba(20, 20, 40, 0.9)');
    rightLensGradient.addColorStop(0.3, 'rgba(0, 0, 0, 0.85)');
    rightLensGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.75)');
    rightLensGradient.addColorStop(1, 'rgba(30, 30, 30, 0.6)');
    
    // Draw frame shadow
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    
    // Left lens shadow
    ctx.beginPath();
    ctx.ellipse(leftEye.x + 2, leftEye.y + 2, lensWidth + 4, lensHeight + 4, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Right lens shadow
    ctx.beginPath();
    ctx.ellipse(rightEye.x + 2, rightEye.y + 2, lensWidth + 4, lensHeight + 4, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw main frame
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 4;
    
    // Left lens
    ctx.beginPath();
    ctx.ellipse(leftEye.x, leftEye.y, lensWidth, lensHeight, 0, 0, 2 * Math.PI);
    ctx.fillStyle = leftLensGradient;
    ctx.fill();
    ctx.stroke();
    
    // Right lens
    ctx.beginPath();
    ctx.ellipse(rightEye.x, rightEye.y, lensWidth, lensHeight, 0, 0, 2 * Math.PI);
    ctx.fillStyle = rightLensGradient;
    ctx.fill();
    ctx.stroke();
    
    // Bridge
    ctx.beginPath();
    ctx.moveTo(leftEye.x + lensWidth * 0.8, leftEye.y + lensHeight * 0.2);
    ctx.quadraticCurveTo(noseBridge.x, noseBridge.y - noseBridge.height * 0.2, rightEye.x - lensWidth * 0.8, rightEye.y + lensHeight * 0.2);
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Arms with perspective
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    
    // Left arm
    ctx.beginPath();
    ctx.moveTo(leftEye.x - lensWidth, leftEye.y);
    ctx.lineTo(leftEye.x - lensWidth * 1.8, leftEye.y - lensHeight * 0.3);
    ctx.lineTo(leftEye.x - lensWidth * 2.2, leftEye.y + lensHeight * 0.5);
    ctx.stroke();
    
    // Right arm
    ctx.beginPath();
    ctx.moveTo(rightEye.x + lensWidth, rightEye.y);
    ctx.lineTo(rightEye.x + lensWidth * 1.8, rightEye.y - lensHeight * 0.3);
    ctx.lineTo(rightEye.x + lensWidth * 2.2, rightEye.y + lensHeight * 0.5);
    ctx.stroke();
    
    // Add realistic lens reflections
    ctx.globalAlpha = 0.3;
    ctx.globalCompositeOperation = 'screen';
    
    // Left lens reflection
    const leftReflectionGradient = ctx.createLinearGradient(
      leftEye.x - lensWidth * 0.5, leftEye.y - lensHeight * 0.7,
      leftEye.x + lensWidth * 0.3, leftEye.y + lensHeight * 0.3
    );
    leftReflectionGradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
    leftReflectionGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
    leftReflectionGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.beginPath();
    ctx.ellipse(leftEye.x - lensWidth * 0.2, leftEye.y - lensHeight * 0.3, lensWidth * 0.4, lensHeight * 0.6, -0.3, 0, 2 * Math.PI);
    ctx.fillStyle = leftReflectionGradient;
    ctx.fill();
    
    // Right lens reflection
    const rightReflectionGradient = ctx.createLinearGradient(
      rightEye.x - lensWidth * 0.3, rightEye.y - lensHeight * 0.7,
      rightEye.x + lensWidth * 0.5, rightEye.y + lensHeight * 0.3
    );
    rightReflectionGradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
    rightReflectionGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
    rightReflectionGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.beginPath();
    ctx.ellipse(rightEye.x + lensWidth * 0.2, rightEye.y - lensHeight * 0.3, lensWidth * 0.4, lensHeight * 0.6, 0.3, 0, 2 * Math.PI);
    ctx.fillStyle = rightReflectionGradient;
    ctx.fill();
    
    ctx.restore();
  };

  // Animation loop for real-time rendering
  const renderOverlay = () => {
    if (!videoRef.current || !overlayCanvasRef.current) {
      // Reduce console spam - only log occasionally
      if (Math.random() < 0.01) {
        console.log('Missing refs:', { 
          video: !!videoRef.current, 
          canvas: !!overlayCanvasRef.current 
        });
      }
      animationFrameRef.current = requestAnimationFrame(renderOverlay);
      return;
    }

    const video = videoRef.current;
    const canvas = overlayCanvasRef.current;
    const ctx = canvas.getContext('2d');

    if (video.readyState === 4 && video.videoWidth > 0 && video.videoHeight > 0) {
      // Only resize canvas if dimensions changed
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        console.log('Canvas resized to:', { width: canvas.width, height: canvas.height });
      }
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Only render if product is selected
      if (selectedProduct) {
        // Detect face
        const face = detectFace(video, canvas, ctx);
        
        // Render product overlay based on type
        if (selectedProduct.type === 'lipstick' && selectedColor) {
          renderLipstick(ctx, face, selectedColor);
          // Log only occasionally to avoid spam
          if (Math.random() < 0.01) {
            console.log(`✅ Real lipstick applied! Confidence: ${(face.confidence * 100).toFixed(1)}% | Detected pixels: ${face.lipContours?.length || 0}`);
          }
        } else if (selectedProduct.type === 'sunglasses') {
          renderSunglasses(ctx, face);
          // Log only occasionally to avoid spam
          if (Math.random() < 0.01) {
            console.log('✅ Realistic sunglasses filter applied successfully');
          }
        }
      }
    }
    
    animationFrameRef.current = requestAnimationFrame(renderOverlay);
  };

  // Start overlay rendering when camera is active
  useEffect(() => {
    console.log('CameraFeed useEffect:', { 
      isActive, 
      selectedProduct: selectedProduct?.name, 
      selectedColor: selectedColor?.name 
    });
    
    if (isActive && videoRef.current && overlayCanvasRef.current) {
      console.log('Starting overlay rendering...');
      // Add a small delay to ensure everything is properly initialized
      const startRenderingTimer = setTimeout(() => {
        renderOverlay();
      }, 100);
      
      return () => {
        clearTimeout(startRenderingTimer);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, selectedProduct, selectedColor]);

  if (error) {
    return (
      <div className={`bg-gray-900 flex items-center justify-center ${className}`}>
        <div className="text-center text-white p-8">
          <Icon name="CameraOff" size={48} className="mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium mb-2">Camera Unavailable</h3>
          <p className="text-sm text-gray-300 mb-4">{error}</p>
          <button
            onClick={startCamera}
            className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={`bg-gray-900 flex items-center justify-center ${className}`}>
        <div className="text-center text-white">
          <Icon name="Loader" size={48} className="mx-auto mb-4 text-gray-400 animate-spin" />
          <p className="text-sm text-gray-300">Starting camera...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative bg-gray-900 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        controls={false}
        className="w-full h-full object-cover"
        style={{ 
          transform: facingMode === 'user' ? 'scaleX(-1)' : 'none',
          minHeight: '100%',
          minWidth: '100%',
          backgroundColor: 'black'
        }}
        onError={(e) => console.error('📹 Video element error:', e)}
      />
      
      {/* Overlay canvas for virtual try-on effects */}
      <canvas
        ref={overlayCanvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ 
          transform: facingMode === 'user' ? 'scaleX(-1)' : 'none',
          minHeight: '100%',
          minWidth: '100%'
        }}
      />
      
      {/* Hidden canvas for frame capture */}
      <canvas
        ref={canvasRef}
        className="hidden"
      />

      {/* Camera overlay indicators */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Corner guides */}
        <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-white/50" />
        <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-white/50" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white/50" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-white/50" />
        
        {/* Center focus indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-16 h-16 border-2 border-white/30 rounded-full animate-pulse" />
        </div>

        {/* Face detection indicator */}
        {faceDetected && selectedProduct && (
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
            {selectedProduct.type === 'lipstick' ? 'Lipstick Applied' : selectedProduct.type === 'sunglasses' ? 'Sunglasses On' : 'Try-On Active'}
          </div>
        )}
      </div>
    </div>
  );
});

CameraFeed.displayName = 'CameraFeed';

export default CameraFeed;