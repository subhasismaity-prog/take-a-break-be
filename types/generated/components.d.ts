import type { Schema, Struct } from '@strapi/strapi';

export interface AmenitiesAmenities extends Struct.ComponentSchema {
  collectionName: 'components_amenities_amenities';
  info: {
    displayName: 'amenities';
  };
  attributes: {
    facilities: Schema.Attribute.RichText;
  };
}

export interface ListWithTextListWithText extends Struct.ComponentSchema {
  collectionName: 'components_list_with_text_list_with_texts';
  info: {
    displayName: 'list-with-text';
  };
  attributes: {};
}

export interface LocationLocation extends Struct.ComponentSchema {
  collectionName: 'components_location_locations';
  info: {
    displayName: 'location';
  };
  attributes: {
    lat: Schema.Attribute.Decimal;
    long: Schema.Attribute.Decimal;
    place: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'amenities.amenities': AmenitiesAmenities;
      'list-with-text.list-with-text': ListWithTextListWithText;
      'location.location': LocationLocation;
    }
  }
}
