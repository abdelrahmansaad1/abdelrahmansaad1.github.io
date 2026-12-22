---
title: "PolySeg Plus: Polyp Segmentation Using Deep Learning with Cost Effective Active Learning"
collection: publications
category: manuscripts
permalink: /publication/2010-10-01-paper-title-number-2
excerpt: 'A deep convolution neural network image segmentation model based on a cost-effective active learning mechanism is proposed and named PolySeg Plus. It is intended to address polyp segmentation with a lack of labeled data and a high false-positive rate of polyp discovery. In addition to applying active learning, which assisted in labeling more image samples, a comprehensive polyp dataset formed of five benchmark datasets was generated to increase the number of images. To enhance the captured image features, the locally shared feature method is used, which utilizes the power of employing neighboring features together with one another to improve the quality of image features and overcome the drawbacks of the Conditional Random Features method. Medical image segmentation was performed using ResUNet++, ResUNet, UNet++, and UNet models. Gaussian noise was removed from the images using a gaussian filter, and the images were then augmented before being fed into the models. In addition to optimizing model performance through hyperparameter tuning, grid search is used to select the optimum parameters to maximize model performance. The results demonstrated a significant improvement and applicability of the proposed method in polyp segmentation when compared to state-of-the-art methods on the datasets CVC-ClinicDB, CVC-ColonDB, ETIS Larib Polyp DB, KVASIR-SEG, and Kvasir-Sessile, with Dice coefficients of 0.9558, 0.8947, 0.7547, 0.9476, and 0.6023, respectively. Not only did the suggested method improve the dice coefficients on the individual datasets, but it also produced better results on the comprehensive dataset, which will contribute to the development of computer-aided diagnosis systems.'
date: 2023-10-01
venue: 'International Journal of Computational Intelligence Systems'
slidesurl: 'https://academicpages.github.io/files/slides2.pdf'
paperurl: 'https://academicpages.github.io/files/P2.pdf'
citation: 'Saad, A.I., Maghraby, F.A. & Badawy, O. PolySeg Plus: Polyp Segmentation Using Deep Learning with Cost Effective Active Learning. <i>Int J Comput Intell Syst</i> 16, 148 (2023). <a href="https://doi.org/10.1007/s44196-023-00330-6" target="_blank">https://doi.org/10.1007/s44196-023-00330-6</a>'
---



Colorectal cancer is recognized as a dangerous disease causing deaths worldwide, with nearly two million new cases and 1 million cancer deaths in the last 2 years. Like any type of cancer, healthy human body cells can turn into harmful cells in the form lesions. Colorectal cancer commonly arises from polyps of the colon or rectal epithelium, which are non-cancerous neoplasms. Some polyps can develop into precancerous lesions, which can lead to colorectal cancer. Detecting and removing adenomas early (early screening) will reduce the severity of colorectal cancer. In the USA, colorectal cancer represents the third most common reason causing cancer for men and women and the second reason causing deaths for both genders.

Colorectal cancer, which is also called bowel cancer, has several risk factors that have been approved by the American Cancer Society. The most important risk factors are lifestyle-related and changeable, such as being overweight or obese, not being physically active, certain types of diet, and alcohol consumption. On the contrary, there are other factors that cannot be changed over time, such as one’s age, history of a certain person or one of his family members with polyps, cancer, or inflammatory bowel disease, as well as an inherited syndrome.

The Adenomas Detection Rate (ADR) measures the frequency with which a practitioner detects precancerous adenomas. A 1% rate is considered a good adenoma detection rate, which is accompanied by a 3% reduction in the risk of having colorectal cancer. This rate is thought to be influenced by two aspects: blind spots and human error. The first aspect could be addressed using a broad scope, while the second aspect is challenging, and researchers are very interested in artificial intelligence to reduce human error.

A medical endoscopy decision support system follows a standard procedure. The first step is often to prepare the tissue region to be studied. Preprocessing may be required after an image has been acquired to improve the quality of degraded photos. Based on the application’s goal, the appropriate features must then be located and extracted to detect polyps or cancer. Some methods, like classification, are intended for Content-Based Image Retrieval (CBIR) or Content-Based Video Retrieval (CBVR). The primary distinction between automated decision support systems and CBIR/CBVR systems is that the output of a decision support system based on automation can be a suggestion for the last diagnosis phase or more information for a diagnosis.

Medical image segmentation is the process of extracting Regions of Interest (ROIs) from 3D image data such as Magnetic Resonance Imaging (MRI) or Computed Tomography (CT) scans. The primary goal of the segmentation task is to highlight areas of the anatomy needed for a specific study. Segmentation of images consumes much time, but recent advances in Artificial Intelligence (AI) tools are trying to make repetitive tasks faster and more efficient.

The problem is to detect and remove precancerous adenomas in patients with colorectal cancer, which significantly reduces the severity of the disease. Factors such as lifestyle risks and genetic syndromes contribute to the development of the disease. Therefore, more efficient and accurate detection methods are needed to reduce human error and eliminate screening blind spots. A medical endoscopy decision support system using AI tools and image segmentation techniques may improve adenoma detection rates and reduce the impact of colorectal cancer.

The novelty and main work of this paper are as follows:

1.
Reducing the high false-positive rates of polyp discovery in SOTA algorithms.

2.
Enhancing and improving the image quality in the preprocessing phase using Gaussian filters.

3.
Contributing to the shortage of labeled data (normal images without polyps) problem by applying a cost-effective active learning technique.

4.
Creating a comprehensive polyp dataset by combining six different datasets.

5.
Applying Locally Shared Featured technique and integrating it with deep learning models to improve their performance and reduce computational time.

6.
Hyperparameter tuning using grid search to enhance the performance of the models.

The proposed study aims to develop an automated system to help gastroenterologists segment polyps of various sizes and decide whether to remove or leave the polyp after examination. A Gaussian filter is used in the preprocessing stage to improve the image quality. We combine six different data sets to create a comprehensive polyp data set and use active learning techniques to address the lack of normal labeled data (images without polyps). Grid search hyperparameter tuning is performed to select the best parameters and optimize the model. The ultimate goal is to improve the accuracy and efficiency of polyp segmentation, giving gastroenterologists better information to make informed polypectomy decisions.