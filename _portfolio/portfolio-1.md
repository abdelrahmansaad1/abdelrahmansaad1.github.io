---
layout: archive
title: ""
permalink: /portfolio/
author_profile: true
redirect_from:
  - /projects/
---

# Selected Projects

## 1. Mobilytics – Mobile Sales Analytics

[Open Mobilytics Power BI dashboard](https://app.powerbi.com/)

Mobile Sales Analytics is an interactive Business Intelligence project developed using Microsoft Power BI. The project aims to transform mobile sales data into meaningful business insights through interactive dashboards, performance indicators, and data visualizations.

The dashboard provides an overview of sales performance, product performance, customer insights, geographic distribution, and sales trends over time.

The main goal is to help business users understand sales performance, identify opportunities, monitor key metrics, and support data-driven decision-making.

### Dashboard sections

- **Dashboard:** Executive overview of mobile sales performance.
- **Products Overview:** Product and brand performance.
- **Customer Analysis:** Customer insights and geographic distribution.
- **Sales Insights:** Sales trends and time-based analysis.

### Project snapshots

<!-- Add your screenshots to images/projects/ and update these filenames. -->
<div class="project-images"
     style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 25px; width: 100%;">
  <figure>
    <img src="/images/Executive-Overview.png"
         alt="Dashboard">
    <figcaption style="text-align: center !important; display: block; width: 100%;">
  Dashboard
</figcaption>
  </figure>

  <figure>
    <img src="/images/Product-Performance.png"
         alt="Products overview">
       <figcaption style="text-align: center !important; display: block; width: 100%;">
  Products overview
</figcaption>
  </figure>

  <figure>
    <img src="/images/Customer-Geographic-Analysis.png"
         alt="Customer analysis">
       <figcaption style="text-align: center !important; display: block; width: 100%;">
Customer analysis
</figcaption>
  </figure>

  <figure>
    <img src="/images/Sales-Trends-Time-Analysis.png"
         alt="Sales insights">
           <figcaption style="text-align: center !important; display: block; width: 100%;">
Sales insights
</figcaption>
  </figure>

 <figure style="grid-column: 1 / -1; width: 50%; justify-self: center;">
    <img src="/images/Ask-Mobilytics.png"
         alt="Ask mobilytics">
           <figcaption style="text-align: center !important; display: block; width: 100%;">
Ask mobilytics
</figcaption>
  </figure>

</div>
---

## 2. PolyDSS – Computer-Aided Decision Support System for Multiclass Colon Polyps

PolyDSS is a computer-aided decision support system that segments and classifies colon polyps using deep learning, generative adversarial networks (GANs), and image-processing techniques to aid early cancer detection.

The project consists of two modules:

- **PolySeg Plus:** Polyp segmentation across datasets.
- **PolyDSS:** Polyp classification based on the Paris medical classification system.

### Core functions and techniques

1. Two segmentation models: Residual U-Net (ResUNet) and Residual U-Net Plus Plus (ResUNet++) with Locally Shared Features (LSF).
2. Five classification models based on EfficientNet architectures.
3. Data augmentation techniques.
4. Ensemble learning using majority voting.
5. Paris classification system.

### Main goals and contributions

1. Assist endoscopists in classifying polyps and provide recommendations for resection using EMR or ESD in accordance with Paris classification guidelines.
2. Help clinicians identify polyps early and choose an appropriate treatment approach.
3. Develop an easy-to-use graphical user interface (GUI) that puts the model into practice in colonoscopy.
4. Address image shortages using image augmentation and transfer-learning models.
5. Use the Paris classification system to classify polyps into six classes: 0-Ip, 0-Ips, 0-Is, 0-IIa, 0-IIa/c, and 0-IIb.
6. Employ ensemble learning with majority voting to enhance accuracy and model robustness.

### Project snapshots

<!-- Add your screenshots to images/projects/ and update these filenames. -->
<div class="project-images"
     style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 25px; width: 100%;">
  <figure>
    <img src="/images/PolyDSS-model-flow.png"
         alt="An overview of the PolyDSS model flow for polyp segmentation and classification">
              <figcaption style="text-align: center !important; display: block; width: 100%;">
An overview of the PolyDSS model flow for polyp segmentation and classification
</figcaption>
  </figure>

  <figure>
    <img src="/images/seg-class.png"
         alt="Analysis of the segmentation and classification module’s results">
    <figcaption style="text-align: center !important; display: block; width: 100%;">
Analysis of the segmentation and classification module’s results
</figcaption>
  </figure>

  <figure>
    <img src="/images/gui1.png"
         alt="GUI design to aid medical professionals in segmenting and classifying polyps">
    <figcaption style="text-align: center !important; display: block; width: 100%;">
GUI design to aid medical professionals in segmenting and classifying polyps
</figcaption>
  </figure>

  <figure>
    <img src="/images/gui2.png"
         alt="GUI in action (output) where the segmented and classified image appears supplemented by the predicted class value, class risk, resection recommendation, and doctor’s final decision">
 <figcaption style="text-align: center !important; display: block; width: 100%;">
GUI in action (output) where the segmented and classified image appears supplemented by the predicted class value, class risk, resection recommendation, and doctor’s final decision
</figcaption>
  </figure>

 <figure>
    <img src="/images/output.png"
         alt="The final step that displays the user’s recorded decision on the final image">
    <figcaption style="text-align: center !important; display: block; width: 100%;">
The final step that displays the user’s recorded decision on the final image
</figcaption>
  </figure>


 <figure>
    <img src="/images/guicalendar.png"
         alt="Patient cases screen, from which the user can retrieve patient files after selecting a specific date or search by patient case number">
   <figcaption style="text-align: center !important; display: block; width: 100%;">
Patient cases screen, from which the user can retrieve patient files after selecting a specific date or search by patient case number
</figcaption>
  </figure>

</div>
