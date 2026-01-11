/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: aiagentexamples
 * Interface for AIAgentExamples
 */
export interface AIAgentExamples {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  shortDescription?: string;
  /** @wixFieldType text */
  detailedDescription?: string;
  /** @wixFieldType image */
  mainImage?: string;
  /** @wixFieldType text */
  useCaseCategory?: string;
  /** @wixFieldType text */
  keyCapabilities?: string;
}


/**
 * Collection ID: aiagenttemplates
 * Interface for AIAgentTemplates
 */
export interface AIAgentTemplates {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  templateName?: string;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType text */
  configurationSchema?: string;
  /** @wixFieldType text */
  useCase?: string;
  /** @wixFieldType text */
  complexityLevel?: string;
  /** @wixFieldType image */
  previewImage?: string;
  /** @wixFieldType boolean */
  isRecommended?: boolean;
}


/**
 * Collection ID: aicapabilities
 * Interface for AICapabilities
 */
export interface AICapabilities {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  capabilityName?: string;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType text */
  capabilityType?: string;
  /** @wixFieldType text */
  modelAlgorithm?: string;
  /** @wixFieldType text */
  keyFeatures?: string;
  /** @wixFieldType text */
  applicationAreas?: string;
  /** @wixFieldType url */
  documentationUrl?: string;
  /** @wixFieldType image */
  diagramImage?: string;
}


/**
 * Collection ID: aitools
 * Interface for AITools
 */
export interface AITools {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  toolName?: string;
  /** @wixFieldType text */
  shortDescription?: string;
  /** @wixFieldType text */
  capabilities?: string;
  /** @wixFieldType image */
  toolImage?: string;
  /** @wixFieldType url */
  toolUrl?: string;
  /** @wixFieldType text */
  category?: string;
}


/**
 * Collection ID: businessfeatures
 * Interface for BusinessFeatures
 */
export interface BusinessFeatures {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  featureName?: string;
  /** @wixFieldType text */
  shortDescription?: string;
  /** @wixFieldType text */
  valueProposition?: string;
  /** @wixFieldType image */
  featureImage?: string;
  /** @wixFieldType text */
  callToActionText?: string;
  /** @wixFieldType url */
  callToActionUrl?: string;
}


/**
 * Collection ID: machinelearningfeatures
 * Interface for MachineLearningFeatures
 */
export interface MachineLearningFeatures {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  featureName?: string;
  /** @wixFieldType text */
  shortDescription?: string;
  /** @wixFieldType text */
  detailedDescription?: string;
  /** @wixFieldType text */
  benefits?: string;
  /** @wixFieldType text */
  applications?: string;
  /** @wixFieldType image */
  featureImage?: string;
  /** @wixFieldType url */
  learnMoreUrl?: string;
}


/**
 * Collection ID: registrations
 * Interface for Registrations
 */
export interface Registrations {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  firstName?: string;
  /** @wixFieldType text */
  lastName?: string;
  /** @wixFieldType text */
  email?: string;
  /** @wixFieldType text */
  phone?: string;
  /** @wixFieldType text */
  company?: string;
  /** @wixFieldType text */
  businessType?: string;
  /** @wixFieldType text */
  desiredDomain?: string;
  /** @wixFieldType boolean */
  aiAgentInterest?: boolean;
  /** @wixFieldType text */
  additionalNotes?: string;
  /** @wixFieldType datetime */
  registrationDate?: Date | string;
}
