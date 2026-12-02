export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: any; output: any; }
  GraphQLBigInt: { input: any; output: any; }
  GraphQLJsonFilter: { input: any; output: any; }
  GraphQLStringOrFloat: { input: any; output: any; }
  JSON: { input: any; output: any; }
};

export type EventEnum =
  | 'create'
  | 'delete'
  | 'update';

export type Mutation = {
  __typename?: 'Mutation';
  create_app_liste_eintrag_item?: Maybe<App_Liste_Eintrag>;
  create_app_liste_eintrag_items: Array<App_Liste_Eintrag>;
  create_app_liste_item?: Maybe<App_Liste>;
  create_app_liste_items: Array<App_Liste>;
  create_app_markierung_item?: Maybe<App_Markierung>;
  create_app_markierung_items: Array<App_Markierung>;
  delete_app_liste_eintrag_item?: Maybe<Delete_One>;
  delete_app_liste_eintrag_items?: Maybe<Delete_Many>;
  delete_app_liste_item?: Maybe<Delete_One>;
  delete_app_liste_items?: Maybe<Delete_Many>;
  delete_app_markierung_item?: Maybe<Delete_One>;
  delete_app_markierung_items?: Maybe<Delete_Many>;
  update_app_liste_batch: Array<App_Liste>;
  update_app_liste_eintrag_batch: Array<App_Liste_Eintrag>;
  update_app_liste_eintrag_item?: Maybe<App_Liste_Eintrag>;
  update_app_liste_eintrag_items: Array<App_Liste_Eintrag>;
  update_app_liste_item?: Maybe<App_Liste>;
  update_app_liste_items: Array<App_Liste>;
  update_app_markierung_batch: Array<App_Markierung>;
  update_app_markierung_item?: Maybe<App_Markierung>;
  update_app_markierung_items: Array<App_Markierung>;
};


export type MutationCreate_App_Liste_Eintrag_ItemArgs = {
  data: Create_App_Liste_Eintrag_Input;
};


export type MutationCreate_App_Liste_Eintrag_ItemsArgs = {
  data?: InputMaybe<Array<Create_App_Liste_Eintrag_Input>>;
  filter?: InputMaybe<App_Liste_Eintrag_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationCreate_App_Liste_ItemArgs = {
  data: Create_App_Liste_Input;
};


export type MutationCreate_App_Liste_ItemsArgs = {
  data?: InputMaybe<Array<Create_App_Liste_Input>>;
  filter?: InputMaybe<App_Liste_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationCreate_App_Markierung_ItemArgs = {
  data: Create_App_Markierung_Input;
};


export type MutationCreate_App_Markierung_ItemsArgs = {
  data?: InputMaybe<Array<Create_App_Markierung_Input>>;
  filter?: InputMaybe<App_Markierung_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationDelete_App_Liste_Eintrag_ItemArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDelete_App_Liste_Eintrag_ItemsArgs = {
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
};


export type MutationDelete_App_Liste_ItemArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDelete_App_Liste_ItemsArgs = {
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
};


export type MutationDelete_App_Markierung_ItemArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDelete_App_Markierung_ItemsArgs = {
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
};


export type MutationUpdate_App_Liste_BatchArgs = {
  data?: InputMaybe<Array<Update_App_Liste_Input>>;
  filter?: InputMaybe<App_Liste_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationUpdate_App_Liste_Eintrag_BatchArgs = {
  data?: InputMaybe<Array<Update_App_Liste_Eintrag_Input>>;
  filter?: InputMaybe<App_Liste_Eintrag_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationUpdate_App_Liste_Eintrag_ItemArgs = {
  data: Update_App_Liste_Eintrag_Input;
  id: Scalars['ID']['input'];
};


export type MutationUpdate_App_Liste_Eintrag_ItemsArgs = {
  data: Update_App_Liste_Eintrag_Input;
  filter?: InputMaybe<App_Liste_Eintrag_Filter>;
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationUpdate_App_Liste_ItemArgs = {
  data: Update_App_Liste_Input;
  id: Scalars['ID']['input'];
};


export type MutationUpdate_App_Liste_ItemsArgs = {
  data: Update_App_Liste_Input;
  filter?: InputMaybe<App_Liste_Filter>;
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationUpdate_App_Markierung_BatchArgs = {
  data?: InputMaybe<Array<Update_App_Markierung_Input>>;
  filter?: InputMaybe<App_Markierung_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MutationUpdate_App_Markierung_ItemArgs = {
  data: Update_App_Markierung_Input;
  id: Scalars['ID']['input'];
};


export type MutationUpdate_App_Markierung_ItemsArgs = {
  data: Update_App_Markierung_Input;
  filter?: InputMaybe<App_Markierung_Filter>;
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Query = {
  __typename?: 'Query';
  app_liste: Array<App_Liste>;
  app_liste_aggregated: Array<App_Liste_Aggregated>;
  app_liste_by_id?: Maybe<App_Liste>;
  app_liste_by_version?: Maybe<Version_App_Liste>;
  app_liste_eintrag: Array<App_Liste_Eintrag>;
  app_liste_eintrag_aggregated: Array<App_Liste_Eintrag_Aggregated>;
  app_liste_eintrag_by_id?: Maybe<App_Liste_Eintrag>;
  app_liste_eintrag_by_version?: Maybe<Version_App_Liste_Eintrag>;
  app_markierung: Array<App_Markierung>;
  app_markierung_aggregated: Array<App_Markierung_Aggregated>;
  app_markierung_by_id?: Maybe<App_Markierung>;
  app_markierung_by_version?: Maybe<Version_App_Markierung>;
  autor: Array<Autor>;
  autor_aggregated: Array<Autor_Aggregated>;
  autor_by_id?: Maybe<Autor>;
  autor_by_version?: Maybe<Version_Autor>;
  bewertungKleinerKreis: Array<BewertungKleinerKreis>;
  bewertungKleinerKreis_aggregated: Array<BewertungKleinerKreis_Aggregated>;
  bewertungKleinerKreis_by_id?: Maybe<BewertungKleinerKreis>;
  bewertungKleinerKreis_by_version?: Maybe<Version_BewertungKleinerKreis>;
  freie_musikstuecke: Array<Freie_Musikstuecke>;
  freie_musikstuecke_aggregated: Array<Freie_Musikstuecke_Aggregated>;
  freie_musikstuecke_by_id?: Maybe<Freie_Musikstuecke>;
  freie_musikstuecke_by_version?: Maybe<Version_Freie_Musikstuecke>;
  gemeinde: Array<Gemeinde>;
  gemeinde_aggregated: Array<Gemeinde_Aggregated>;
  gemeinde_by_id?: Maybe<Gemeinde>;
  gemeinde_by_version?: Maybe<Version_Gemeinde>;
  gesangbuchlied: Array<Gesangbuchlied>;
  gesangbuchlied_aggregated: Array<Gesangbuchlied_Aggregated>;
  gesangbuchlied_by_id?: Maybe<Gesangbuchlied>;
  gesangbuchlied_by_version?: Maybe<Version_Gesangbuchlied>;
  gesangbuchlied_kategorie: Array<Gesangbuchlied_Kategorie>;
  gesangbuchlied_kategorie_aggregated: Array<Gesangbuchlied_Kategorie_Aggregated>;
  gesangbuchlied_kategorie_by_id?: Maybe<Gesangbuchlied_Kategorie>;
  gesangbuchlied_kategorie_by_version?: Maybe<Version_Gesangbuchlied_Kategorie>;
  kategorie: Array<Kategorie>;
  kategorie_aggregated: Array<Kategorie_Aggregated>;
  kategorie_by_id?: Maybe<Kategorie>;
  kategorie_by_version?: Maybe<Version_Kategorie>;
  melodie: Array<Melodie>;
  melodie_aggregated: Array<Melodie_Aggregated>;
  melodie_autor: Array<Melodie_Autor>;
  melodie_autor_aggregated: Array<Melodie_Autor_Aggregated>;
  melodie_autor_by_id?: Maybe<Melodie_Autor>;
  melodie_autor_by_version?: Maybe<Version_Melodie_Autor>;
  melodie_by_id?: Maybe<Melodie>;
  melodie_by_version?: Maybe<Version_Melodie>;
  melodie_files: Array<Melodie_Files>;
  melodie_files_aggregated: Array<Melodie_Files_Aggregated>;
  melodie_files_by_id?: Maybe<Melodie_Files>;
  melodie_files_by_version?: Maybe<Version_Melodie_Files>;
  settings?: Maybe<Settings>;
  settings_by_version?: Maybe<Version_Settings>;
  text: Array<Text>;
  text_aggregated: Array<Text_Aggregated>;
  text_autor: Array<Text_Autor>;
  text_autor_aggregated: Array<Text_Autor_Aggregated>;
  text_autor_by_id?: Maybe<Text_Autor>;
  text_autor_by_version?: Maybe<Version_Text_Autor>;
  text_by_id?: Maybe<Text>;
  text_by_version?: Maybe<Version_Text>;
};


export type QueryApp_ListeArgs = {
  filter?: InputMaybe<App_Liste_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryApp_Liste_AggregatedArgs = {
  filter?: InputMaybe<App_Liste_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryApp_Liste_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryApp_Liste_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryApp_Liste_EintragArgs = {
  filter?: InputMaybe<App_Liste_Eintrag_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryApp_Liste_Eintrag_AggregatedArgs = {
  filter?: InputMaybe<App_Liste_Eintrag_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryApp_Liste_Eintrag_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryApp_Liste_Eintrag_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryApp_MarkierungArgs = {
  filter?: InputMaybe<App_Markierung_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryApp_Markierung_AggregatedArgs = {
  filter?: InputMaybe<App_Markierung_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryApp_Markierung_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryApp_Markierung_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryAutorArgs = {
  filter?: InputMaybe<Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryAutor_AggregatedArgs = {
  filter?: InputMaybe<Autor_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryAutor_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAutor_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryBewertungKleinerKreisArgs = {
  filter?: InputMaybe<BewertungKleinerKreis_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBewertungKleinerKreis_AggregatedArgs = {
  filter?: InputMaybe<BewertungKleinerKreis_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBewertungKleinerKreis_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryBewertungKleinerKreis_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryFreie_MusikstueckeArgs = {
  filter?: InputMaybe<Freie_Musikstuecke_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryFreie_Musikstuecke_AggregatedArgs = {
  filter?: InputMaybe<Freie_Musikstuecke_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryFreie_Musikstuecke_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryFreie_Musikstuecke_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryGemeindeArgs = {
  filter?: InputMaybe<Gemeinde_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryGemeinde_AggregatedArgs = {
  filter?: InputMaybe<Gemeinde_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryGemeinde_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGemeinde_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryGesangbuchliedArgs = {
  filter?: InputMaybe<Gesangbuchlied_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryGesangbuchlied_AggregatedArgs = {
  filter?: InputMaybe<Gesangbuchlied_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryGesangbuchlied_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGesangbuchlied_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryGesangbuchlied_KategorieArgs = {
  filter?: InputMaybe<Gesangbuchlied_Kategorie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryGesangbuchlied_Kategorie_AggregatedArgs = {
  filter?: InputMaybe<Gesangbuchlied_Kategorie_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryGesangbuchlied_Kategorie_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGesangbuchlied_Kategorie_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryKategorieArgs = {
  filter?: InputMaybe<Kategorie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryKategorie_AggregatedArgs = {
  filter?: InputMaybe<Kategorie_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryKategorie_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryKategorie_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryMelodieArgs = {
  filter?: InputMaybe<Melodie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryMelodie_AggregatedArgs = {
  filter?: InputMaybe<Melodie_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryMelodie_AutorArgs = {
  filter?: InputMaybe<Melodie_Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryMelodie_Autor_AggregatedArgs = {
  filter?: InputMaybe<Melodie_Autor_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryMelodie_Autor_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMelodie_Autor_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryMelodie_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMelodie_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryMelodie_FilesArgs = {
  filter?: InputMaybe<Melodie_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryMelodie_Files_AggregatedArgs = {
  filter?: InputMaybe<Melodie_Files_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryMelodie_Files_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMelodie_Files_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySettingsArgs = {
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySettings_By_VersionArgs = {
  version: Scalars['String']['input'];
};


export type QueryTextArgs = {
  filter?: InputMaybe<Text_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryText_AggregatedArgs = {
  filter?: InputMaybe<Text_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryText_AutorArgs = {
  filter?: InputMaybe<Text_Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryText_Autor_AggregatedArgs = {
  filter?: InputMaybe<Text_Autor_Filter>;
  groupBy?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryText_Autor_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryText_Autor_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryText_By_IdArgs = {
  id: Scalars['ID']['input'];
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryText_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  app_liste_eintrag_mutated?: Maybe<App_Liste_Eintrag_Mutated>;
  app_liste_mutated?: Maybe<App_Liste_Mutated>;
  app_markierung_mutated?: Maybe<App_Markierung_Mutated>;
  autor_mutated?: Maybe<Autor_Mutated>;
  bewertungKleinerKreis_mutated?: Maybe<BewertungKleinerKreis_Mutated>;
  directus_files_mutated?: Maybe<Directus_Files_Mutated>;
  directus_roles_mutated?: Maybe<Directus_Roles_Mutated>;
  directus_users_mutated?: Maybe<Directus_Users_Mutated>;
  freie_musikstuecke_mutated?: Maybe<Freie_Musikstuecke_Mutated>;
  gemeinde_mutated?: Maybe<Gemeinde_Mutated>;
  gesangbuchlied_kategorie_mutated?: Maybe<Gesangbuchlied_Kategorie_Mutated>;
  gesangbuchlied_mutated?: Maybe<Gesangbuchlied_Mutated>;
  kategorie_mutated?: Maybe<Kategorie_Mutated>;
  melodie_autor_mutated?: Maybe<Melodie_Autor_Mutated>;
  melodie_files_mutated?: Maybe<Melodie_Files_Mutated>;
  melodie_mutated?: Maybe<Melodie_Mutated>;
  settings_mutated?: Maybe<Settings_Mutated>;
  text_autor_mutated?: Maybe<Text_Autor_Mutated>;
  text_mutated?: Maybe<Text_Mutated>;
};


export type SubscriptionApp_Liste_Eintrag_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionApp_Liste_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionApp_Markierung_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionAutor_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionBewertungKleinerKreis_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionDirectus_Files_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionDirectus_Roles_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionDirectus_Users_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionFreie_Musikstuecke_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionGemeinde_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionGesangbuchlied_Kategorie_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionGesangbuchlied_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionKategorie_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionMelodie_Autor_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionMelodie_Files_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionMelodie_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionSettings_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionText_Autor_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};


export type SubscriptionText_MutatedArgs = {
  event?: InputMaybe<EventEnum>;
};

export type App_Liste = {
  __typename?: 'app_liste';
  date?: Maybe<Scalars['Date']['output']>;
  date_created?: Maybe<Scalars['Date']['output']>;
  date_created_func?: Maybe<Datetime_Functions>;
  date_func?: Maybe<Date_Functions>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  emoji?: Maybe<Scalars['String']['output']>;
  entries?: Maybe<Array<Maybe<App_Liste_Eintrag>>>;
  entries_func?: Maybe<Count_Functions>;
  gemeinde?: Maybe<Gemeinde>;
  id: Scalars['ID']['output'];
  /** Private Abläufe ohne Häkchen werden in der Nacht nach ihrem Tag gelöscht. */
  keep: Scalars['Boolean']['output'];
  kind?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  service_type?: Maybe<Scalars['String']['output']>;
  /** Nur die Gottesdienstleitung setzt Entwurf oder Veröffentlicht. */
  status?: Maybe<Scalars['String']['output']>;
  time?: Maybe<Scalars['Date']['output']>;
  time_func?: Maybe<Time_Functions>;
  user_created?: Maybe<Directus_Users>;
};


export type App_ListeEntriesArgs = {
  filter?: InputMaybe<App_Liste_Eintrag_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type App_ListeGemeindeArgs = {
  filter?: InputMaybe<Gemeinde_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type App_ListeUser_CreatedArgs = {
  filter?: InputMaybe<Directus_Users_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type App_Liste_Aggregated = {
  __typename?: 'app_liste_aggregated';
  count?: Maybe<App_Liste_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<App_Liste_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
};

export type App_Liste_Aggregated_Count = {
  __typename?: 'app_liste_aggregated_count';
  date?: Maybe<Scalars['Int']['output']>;
  date_created?: Maybe<Scalars['Int']['output']>;
  date_updated?: Maybe<Scalars['Int']['output']>;
  emoji?: Maybe<Scalars['Int']['output']>;
  entries?: Maybe<Scalars['Int']['output']>;
  /** Der Ort des Ablaufs. */
  gemeinde?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  /** Private Abläufe ohne Häkchen werden in der Nacht nach ihrem Tag gelöscht. */
  keep?: Maybe<Scalars['Int']['output']>;
  kind?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['Int']['output']>;
  service_type?: Maybe<Scalars['Int']['output']>;
  /** Nur die Gottesdienstleitung setzt Entwurf oder Veröffentlicht. */
  status?: Maybe<Scalars['Int']['output']>;
  time?: Maybe<Scalars['Int']['output']>;
  user_created?: Maybe<Scalars['Int']['output']>;
};

export type App_Liste_Eintrag = {
  __typename?: 'app_liste_eintrag';
  date_created?: Maybe<Scalars['Date']['output']>;
  date_created_func?: Maybe<Datetime_Functions>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  kind: Scalars['String']['output'];
  linked_list?: Maybe<App_Liste>;
  list?: Maybe<App_Liste>;
  note?: Maybe<Scalars['String']['output']>;
  /** Von der Gottesdienstleitung gesetzt. Nur offizielle Einträge sehen die Mitglieder. */
  official: Scalars['Boolean']['output'];
  /** Sortierschlüssel (fractional index): Verschieben ändert nur diese Zeile. */
  position?: Maybe<Scalars['String']['output']>;
  /** Pfad im Werk, z. B. joh/3/16. */
  ref?: Maybe<Scalars['String']['output']>;
  /** Ende eines Bereichs, z. B. joh/3/18. */
  ref_end?: Maybe<Scalars['String']['output']>;
  song?: Maybe<Gesangbuchlied>;
  user_created?: Maybe<Directus_Users>;
  /** Gesungene Strophen; leer heißt alle. */
  verses?: Maybe<Scalars['JSON']['output']>;
  verses_func?: Maybe<App_Liste_Eintrag_Verses_Func>;
  /** Welcher Text, z. B. bibel. */
  work?: Maybe<Scalars['String']['output']>;
};


export type App_Liste_EintragLinked_ListArgs = {
  filter?: InputMaybe<App_Liste_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type App_Liste_EintragListArgs = {
  filter?: InputMaybe<App_Liste_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type App_Liste_EintragSongArgs = {
  filter?: InputMaybe<Gesangbuchlied_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type App_Liste_EintragUser_CreatedArgs = {
  filter?: InputMaybe<Directus_Users_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type App_Liste_Eintrag_Aggregated = {
  __typename?: 'app_liste_eintrag_aggregated';
  avg?: Maybe<App_Liste_Eintrag_Aggregated_Fields>;
  avgDistinct?: Maybe<App_Liste_Eintrag_Aggregated_Fields>;
  count?: Maybe<App_Liste_Eintrag_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<App_Liste_Eintrag_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<App_Liste_Eintrag_Aggregated_Fields>;
  min?: Maybe<App_Liste_Eintrag_Aggregated_Fields>;
  sum?: Maybe<App_Liste_Eintrag_Aggregated_Fields>;
  sumDistinct?: Maybe<App_Liste_Eintrag_Aggregated_Fields>;
};

export type App_Liste_Eintrag_Aggregated_Count = {
  __typename?: 'app_liste_eintrag_aggregated_count';
  date_created?: Maybe<Scalars['Int']['output']>;
  date_updated?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  kind?: Maybe<Scalars['Int']['output']>;
  linked_list?: Maybe<Scalars['Int']['output']>;
  list?: Maybe<Scalars['Int']['output']>;
  note?: Maybe<Scalars['Int']['output']>;
  /** Von der Gottesdienstleitung gesetzt. Nur offizielle Einträge sehen die Mitglieder. */
  official?: Maybe<Scalars['Int']['output']>;
  /** Sortierschlüssel (fractional index): Verschieben ändert nur diese Zeile. */
  position?: Maybe<Scalars['Int']['output']>;
  /** Pfad im Werk, z. B. joh/3/16. */
  ref?: Maybe<Scalars['Int']['output']>;
  /** Ende eines Bereichs, z. B. joh/3/18. */
  ref_end?: Maybe<Scalars['Int']['output']>;
  song?: Maybe<Scalars['Int']['output']>;
  user_created?: Maybe<Scalars['Int']['output']>;
  /** Gesungene Strophen; leer heißt alle. */
  verses?: Maybe<Scalars['Int']['output']>;
  /** Welcher Text, z. B. bibel. */
  work?: Maybe<Scalars['Int']['output']>;
};

export type App_Liste_Eintrag_Aggregated_Fields = {
  __typename?: 'app_liste_eintrag_aggregated_fields';
  song?: Maybe<Scalars['Float']['output']>;
};

export type App_Liste_Eintrag_Filter = {
  _and?: InputMaybe<Array<InputMaybe<App_Liste_Eintrag_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<App_Liste_Eintrag_Filter>>>;
  date_created?: InputMaybe<Date_Filter_Operators>;
  date_created_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  id?: InputMaybe<Id_Filter_Operators>;
  kind?: InputMaybe<String_Filter_Operators>;
  linked_list?: InputMaybe<App_Liste_Filter>;
  list?: InputMaybe<App_Liste_Filter>;
  note?: InputMaybe<String_Filter_Operators>;
  official?: InputMaybe<Boolean_Filter_Operators>;
  position?: InputMaybe<String_Filter_Operators>;
  ref?: InputMaybe<String_Filter_Operators>;
  ref_end?: InputMaybe<String_Filter_Operators>;
  song?: InputMaybe<Gesangbuchlied_Filter>;
  user_created?: InputMaybe<Directus_Users_Filter>;
  verses?: InputMaybe<Json_Filter_Operators>;
  verses_func?: InputMaybe<Count_Function_Filter_Operators>;
  work?: InputMaybe<String_Filter_Operators>;
};

export type App_Liste_Eintrag_Mutated = {
  __typename?: 'app_liste_eintrag_mutated';
  data?: Maybe<App_Liste_Eintrag>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type App_Liste_Eintrag_Quantifier_Filter = {
  _and?: InputMaybe<Array<InputMaybe<App_Liste_Eintrag_Filter>>>;
  _none?: InputMaybe<App_Liste_Eintrag_Filter>;
  _or?: InputMaybe<Array<InputMaybe<App_Liste_Eintrag_Filter>>>;
  _some?: InputMaybe<App_Liste_Eintrag_Filter>;
  date_created?: InputMaybe<Date_Filter_Operators>;
  date_created_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  id?: InputMaybe<Id_Filter_Operators>;
  kind?: InputMaybe<String_Filter_Operators>;
  linked_list?: InputMaybe<App_Liste_Filter>;
  list?: InputMaybe<App_Liste_Filter>;
  note?: InputMaybe<String_Filter_Operators>;
  official?: InputMaybe<Boolean_Filter_Operators>;
  position?: InputMaybe<String_Filter_Operators>;
  ref?: InputMaybe<String_Filter_Operators>;
  ref_end?: InputMaybe<String_Filter_Operators>;
  song?: InputMaybe<Gesangbuchlied_Filter>;
  user_created?: InputMaybe<Directus_Users_Filter>;
  verses?: InputMaybe<Json_Filter_Operators>;
  verses_func?: InputMaybe<Count_Function_Filter_Operators>;
  work?: InputMaybe<String_Filter_Operators>;
};

export type App_Liste_Eintrag_Verses_Func = {
  __typename?: 'app_liste_eintrag_verses_func';
  count?: Maybe<Scalars['Int']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type App_Liste_Eintrag_Verses_FuncJsonArgs = {
  path: Scalars['String']['input'];
};

export type App_Liste_Filter = {
  _and?: InputMaybe<Array<InputMaybe<App_Liste_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<App_Liste_Filter>>>;
  date?: InputMaybe<Date_Filter_Operators>;
  date_created?: InputMaybe<Date_Filter_Operators>;
  date_created_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  date_func?: InputMaybe<Date_Function_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  emoji?: InputMaybe<String_Filter_Operators>;
  entries?: InputMaybe<App_Liste_Eintrag_Quantifier_Filter>;
  entries_func?: InputMaybe<Count_Function_Filter_Operators>;
  gemeinde?: InputMaybe<Gemeinde_Filter>;
  id?: InputMaybe<Id_Filter_Operators>;
  keep?: InputMaybe<Boolean_Filter_Operators>;
  kind?: InputMaybe<String_Filter_Operators>;
  name?: InputMaybe<String_Filter_Operators>;
  service_type?: InputMaybe<String_Filter_Operators>;
  status?: InputMaybe<String_Filter_Operators>;
  time?: InputMaybe<Date_Filter_Operators>;
  time_func?: InputMaybe<Time_Function_Filter_Operators>;
  user_created?: InputMaybe<Directus_Users_Filter>;
};

export type App_Liste_Mutated = {
  __typename?: 'app_liste_mutated';
  data?: Maybe<App_Liste>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type App_Markierung = {
  __typename?: 'app_markierung';
  color?: Maybe<Scalars['String']['output']>;
  date_created?: Maybe<Scalars['Date']['output']>;
  date_created_func?: Maybe<Datetime_Functions>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  note?: Maybe<Scalars['String']['output']>;
  read_at?: Maybe<Scalars['Date']['output']>;
  read_at_func?: Maybe<Datetime_Functions>;
  ref: Scalars['String']['output'];
  user_created?: Maybe<Directus_Users>;
  work: Scalars['String']['output'];
};


export type App_MarkierungUser_CreatedArgs = {
  filter?: InputMaybe<Directus_Users_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type App_Markierung_Aggregated = {
  __typename?: 'app_markierung_aggregated';
  count?: Maybe<App_Markierung_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<App_Markierung_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
};

export type App_Markierung_Aggregated_Count = {
  __typename?: 'app_markierung_aggregated_count';
  color?: Maybe<Scalars['Int']['output']>;
  date_created?: Maybe<Scalars['Int']['output']>;
  date_updated?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  note?: Maybe<Scalars['Int']['output']>;
  read_at?: Maybe<Scalars['Int']['output']>;
  ref?: Maybe<Scalars['Int']['output']>;
  user_created?: Maybe<Scalars['Int']['output']>;
  work?: Maybe<Scalars['Int']['output']>;
};

export type App_Markierung_Filter = {
  _and?: InputMaybe<Array<InputMaybe<App_Markierung_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<App_Markierung_Filter>>>;
  color?: InputMaybe<String_Filter_Operators>;
  date_created?: InputMaybe<Date_Filter_Operators>;
  date_created_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  id?: InputMaybe<Id_Filter_Operators>;
  note?: InputMaybe<String_Filter_Operators>;
  read_at?: InputMaybe<Date_Filter_Operators>;
  read_at_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  ref?: InputMaybe<String_Filter_Operators>;
  user_created?: InputMaybe<Directus_Users_Filter>;
  work?: InputMaybe<String_Filter_Operators>;
};

export type App_Markierung_Mutated = {
  __typename?: 'app_markierung_mutated';
  data?: Maybe<App_Markierung>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Autor = {
  __typename?: 'autor';
  geburtsjahr?: Maybe<Scalars['Int']['output']>;
  geburtsjahrePrefix?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  nachname?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  sterbejahr?: Maybe<Scalars['Int']['output']>;
  sterbejahrPrefix?: Maybe<Scalars['String']['output']>;
  vorname?: Maybe<Scalars['String']['output']>;
};

export type Autor_Aggregated = {
  __typename?: 'autor_aggregated';
  avg?: Maybe<Autor_Aggregated_Fields>;
  avgDistinct?: Maybe<Autor_Aggregated_Fields>;
  count?: Maybe<Autor_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Autor_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Autor_Aggregated_Fields>;
  min?: Maybe<Autor_Aggregated_Fields>;
  sum?: Maybe<Autor_Aggregated_Fields>;
  sumDistinct?: Maybe<Autor_Aggregated_Fields>;
};

export type Autor_Aggregated_Count = {
  __typename?: 'autor_aggregated_count';
  geburtsjahr?: Maybe<Scalars['Int']['output']>;
  geburtsjahrePrefix?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  nachname?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['Int']['output']>;
  sterbejahr?: Maybe<Scalars['Int']['output']>;
  sterbejahrPrefix?: Maybe<Scalars['Int']['output']>;
  vorname?: Maybe<Scalars['Int']['output']>;
};

export type Autor_Aggregated_Fields = {
  __typename?: 'autor_aggregated_fields';
  geburtsjahr?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  sterbejahr?: Maybe<Scalars['Float']['output']>;
};

export type Autor_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Autor_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Autor_Filter>>>;
  geburtsjahr?: InputMaybe<Number_Filter_Operators>;
  geburtsjahrePrefix?: InputMaybe<String_Filter_Operators>;
  id?: InputMaybe<Number_Filter_Operators>;
  nachname?: InputMaybe<String_Filter_Operators>;
  status?: InputMaybe<String_Filter_Operators>;
  sterbejahr?: InputMaybe<Number_Filter_Operators>;
  sterbejahrPrefix?: InputMaybe<String_Filter_Operators>;
  vorname?: InputMaybe<String_Filter_Operators>;
};

export type Autor_Mutated = {
  __typename?: 'autor_mutated';
  data?: Maybe<Autor>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type BewertungKleinerKreis = {
  __typename?: 'bewertungKleinerKreis';
  bezeichner?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  rangfolge?: Maybe<Scalars['Int']['output']>;
};

export type BewertungKleinerKreis_Aggregated = {
  __typename?: 'bewertungKleinerKreis_aggregated';
  avg?: Maybe<BewertungKleinerKreis_Aggregated_Fields>;
  avgDistinct?: Maybe<BewertungKleinerKreis_Aggregated_Fields>;
  count?: Maybe<BewertungKleinerKreis_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<BewertungKleinerKreis_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<BewertungKleinerKreis_Aggregated_Fields>;
  min?: Maybe<BewertungKleinerKreis_Aggregated_Fields>;
  sum?: Maybe<BewertungKleinerKreis_Aggregated_Fields>;
  sumDistinct?: Maybe<BewertungKleinerKreis_Aggregated_Fields>;
};

export type BewertungKleinerKreis_Aggregated_Count = {
  __typename?: 'bewertungKleinerKreis_aggregated_count';
  bezeichner?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  rangfolge?: Maybe<Scalars['Int']['output']>;
};

export type BewertungKleinerKreis_Aggregated_Fields = {
  __typename?: 'bewertungKleinerKreis_aggregated_fields';
  id?: Maybe<Scalars['Float']['output']>;
  rangfolge?: Maybe<Scalars['Float']['output']>;
};

export type BewertungKleinerKreis_Filter = {
  _and?: InputMaybe<Array<InputMaybe<BewertungKleinerKreis_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<BewertungKleinerKreis_Filter>>>;
  bezeichner?: InputMaybe<String_Filter_Operators>;
  id?: InputMaybe<Number_Filter_Operators>;
  rangfolge?: InputMaybe<Number_Filter_Operators>;
};

export type BewertungKleinerKreis_Mutated = {
  __typename?: 'bewertungKleinerKreis_mutated';
  data?: Maybe<BewertungKleinerKreis>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Big_Int_Filter_Operators = {
  _between?: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _eq?: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _gt?: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _gte?: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _in?: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _lt?: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _lte?: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _nbetween?: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _neq?: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _nin?: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Boolean_Filter_Operators = {
  _eq?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<Scalars['Boolean']['input']>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Count_Function_Filter_Operators = {
  count?: InputMaybe<Number_Filter_Operators>;
};

export type Count_Functions = {
  __typename?: 'count_functions';
  count?: Maybe<Scalars['Int']['output']>;
};

export type Create_App_Liste_Eintrag_Input = {
  id?: InputMaybe<Scalars['ID']['input']>;
  kind: Scalars['String']['input'];
  linked_list?: InputMaybe<Create_App_Liste_Input>;
  list?: InputMaybe<Create_App_Liste_Input>;
  note?: InputMaybe<Scalars['String']['input']>;
  /** Von der Gottesdienstleitung gesetzt. Nur offizielle Einträge sehen die Mitglieder. */
  official?: InputMaybe<Scalars['Boolean']['input']>;
  /** Sortierschlüssel (fractional index): Verschieben ändert nur diese Zeile. */
  position?: InputMaybe<Scalars['String']['input']>;
  /** Pfad im Werk, z. B. joh/3/16. */
  ref?: InputMaybe<Scalars['String']['input']>;
  /** Ende eines Bereichs, z. B. joh/3/18. */
  ref_end?: InputMaybe<Scalars['String']['input']>;
  song?: InputMaybe<Scalars['Int']['input']>;
  /** Gesungene Strophen; leer heißt alle. */
  verses?: InputMaybe<Scalars['JSON']['input']>;
  /** Welcher Text, z. B. bibel. */
  work?: InputMaybe<Scalars['String']['input']>;
};

export type Create_App_Liste_Input = {
  date?: InputMaybe<Scalars['Date']['input']>;
  emoji?: InputMaybe<Scalars['String']['input']>;
  entries?: InputMaybe<Array<InputMaybe<Create_App_Liste_Eintrag_Input>>>;
  /** Der Ort des Ablaufs. */
  gemeinde?: InputMaybe<Scalars['ID']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  /** Private Abläufe ohne Häkchen werden in der Nacht nach ihrem Tag gelöscht. */
  keep: Scalars['Boolean']['input'];
  kind?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  service_type?: InputMaybe<Scalars['String']['input']>;
  /** Nur die Gottesdienstleitung setzt Entwurf oder Veröffentlicht. */
  status?: InputMaybe<Scalars['String']['input']>;
  time?: InputMaybe<Scalars['Date']['input']>;
};

export type Create_App_Markierung_Input = {
  color?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  read_at?: InputMaybe<Scalars['Date']['input']>;
  ref: Scalars['String']['input'];
  work: Scalars['String']['input'];
};

export type Date_Filter_Operators = {
  _between?: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _eq?: InputMaybe<Scalars['String']['input']>;
  _gt?: InputMaybe<Scalars['String']['input']>;
  _gte?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _lt?: InputMaybe<Scalars['String']['input']>;
  _lte?: InputMaybe<Scalars['String']['input']>;
  _nbetween?: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Date_Function_Filter_Operators = {
  day?: InputMaybe<Number_Filter_Operators>;
  month?: InputMaybe<Number_Filter_Operators>;
  week?: InputMaybe<Number_Filter_Operators>;
  weekday?: InputMaybe<Number_Filter_Operators>;
  year?: InputMaybe<Number_Filter_Operators>;
};

export type Date_Functions = {
  __typename?: 'date_functions';
  day?: Maybe<Scalars['Int']['output']>;
  month?: Maybe<Scalars['Int']['output']>;
  week?: Maybe<Scalars['Int']['output']>;
  weekday?: Maybe<Scalars['Int']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};

export type Datetime_Function_Filter_Operators = {
  day?: InputMaybe<Number_Filter_Operators>;
  hour?: InputMaybe<Number_Filter_Operators>;
  minute?: InputMaybe<Number_Filter_Operators>;
  month?: InputMaybe<Number_Filter_Operators>;
  second?: InputMaybe<Number_Filter_Operators>;
  week?: InputMaybe<Number_Filter_Operators>;
  weekday?: InputMaybe<Number_Filter_Operators>;
  year?: InputMaybe<Number_Filter_Operators>;
};

export type Datetime_Functions = {
  __typename?: 'datetime_functions';
  day?: Maybe<Scalars['Int']['output']>;
  hour?: Maybe<Scalars['Int']['output']>;
  minute?: Maybe<Scalars['Int']['output']>;
  month?: Maybe<Scalars['Int']['output']>;
  second?: Maybe<Scalars['Int']['output']>;
  week?: Maybe<Scalars['Int']['output']>;
  weekday?: Maybe<Scalars['Int']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};

export type Delete_Many = {
  __typename?: 'delete_many';
  ids: Array<Maybe<Scalars['ID']['output']>>;
};

export type Delete_One = {
  __typename?: 'delete_one';
  id: Scalars['ID']['output'];
};

export type Directus_Files = {
  __typename?: 'directus_files';
  filename_download?: Maybe<Scalars['String']['output']>;
  filesize?: Maybe<Scalars['GraphQLBigInt']['output']>;
  folder?: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  modified_on?: Maybe<Scalars['Date']['output']>;
  modified_on_func?: Maybe<Datetime_Functions>;
  title?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  uploaded_on?: Maybe<Scalars['Date']['output']>;
  uploaded_on_func?: Maybe<Datetime_Functions>;
};

export type Directus_Files_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Directus_Files_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Directus_Files_Filter>>>;
  filename_download?: InputMaybe<String_Filter_Operators>;
  filesize?: InputMaybe<Big_Int_Filter_Operators>;
  folder?: InputMaybe<Id_Filter_Operators>;
  id?: InputMaybe<Id_Filter_Operators>;
  modified_on?: InputMaybe<Date_Filter_Operators>;
  modified_on_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  title?: InputMaybe<String_Filter_Operators>;
  type?: InputMaybe<String_Filter_Operators>;
  uploaded_on?: InputMaybe<Date_Filter_Operators>;
  uploaded_on_func?: InputMaybe<Datetime_Function_Filter_Operators>;
};

export type Directus_Files_Mutated = {
  __typename?: 'directus_files_mutated';
  data?: Maybe<Directus_Files>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Directus_Roles = {
  __typename?: 'directus_roles';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Directus_Roles_Mutated = {
  __typename?: 'directus_roles_mutated';
  data?: Maybe<Directus_Roles>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Directus_Users = {
  __typename?: 'directus_users';
  app_settings?: Maybe<Scalars['JSON']['output']>;
  app_settings_func?: Maybe<Directus_Users_App_Settings_Func>;
  avatar?: Maybe<Directus_Files>;
  email?: Maybe<Scalars['String']['output']>;
  first_name?: Maybe<Scalars['String']['output']>;
  gemeinde?: Maybe<Gemeinde>;
  id: Scalars['ID']['output'];
  language?: Maybe<Scalars['String']['output']>;
  last_name?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['ID']['output']>;
};


export type Directus_UsersAvatarArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Directus_UsersGemeindeArgs = {
  filter?: InputMaybe<Gemeinde_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Directus_Users_App_Settings_Func = {
  __typename?: 'directus_users_app_settings_func';
  count?: Maybe<Scalars['Int']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type Directus_Users_App_Settings_FuncJsonArgs = {
  path: Scalars['String']['input'];
};

export type Directus_Users_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Directus_Users_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Directus_Users_Filter>>>;
  app_settings?: InputMaybe<Json_Filter_Operators>;
  app_settings_func?: InputMaybe<Count_Function_Filter_Operators>;
  avatar?: InputMaybe<Directus_Files_Filter>;
  email?: InputMaybe<String_Filter_Operators>;
  first_name?: InputMaybe<String_Filter_Operators>;
  gemeinde?: InputMaybe<Gemeinde_Filter>;
  id?: InputMaybe<Id_Filter_Operators>;
  language?: InputMaybe<String_Filter_Operators>;
  last_name?: InputMaybe<String_Filter_Operators>;
  role?: InputMaybe<Id_Filter_Operators>;
};

export type Directus_Users_Mutated = {
  __typename?: 'directus_users_mutated';
  data?: Maybe<Directus_Users>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Freie_Musikstuecke = {
  __typename?: 'freie_musikstuecke';
  dauer_sek?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  komponist?: Maybe<Scalars['String']['output']>;
  midi_file?: Maybe<Directus_Files>;
  name?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<Scalars['JSON']['output']>;
  tags_func?: Maybe<Freie_Musikstuecke_Tags_Func>;
};


export type Freie_MusikstueckeMidi_FileArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Freie_Musikstuecke_Aggregated = {
  __typename?: 'freie_musikstuecke_aggregated';
  avg?: Maybe<Freie_Musikstuecke_Aggregated_Fields>;
  avgDistinct?: Maybe<Freie_Musikstuecke_Aggregated_Fields>;
  count?: Maybe<Freie_Musikstuecke_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Freie_Musikstuecke_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Freie_Musikstuecke_Aggregated_Fields>;
  min?: Maybe<Freie_Musikstuecke_Aggregated_Fields>;
  sum?: Maybe<Freie_Musikstuecke_Aggregated_Fields>;
  sumDistinct?: Maybe<Freie_Musikstuecke_Aggregated_Fields>;
};

export type Freie_Musikstuecke_Aggregated_Count = {
  __typename?: 'freie_musikstuecke_aggregated_count';
  dauer_sek?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  komponist?: Maybe<Scalars['Int']['output']>;
  midi_file?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<Scalars['Int']['output']>;
};

export type Freie_Musikstuecke_Aggregated_Fields = {
  __typename?: 'freie_musikstuecke_aggregated_fields';
  dauer_sek?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

export type Freie_Musikstuecke_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Freie_Musikstuecke_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Freie_Musikstuecke_Filter>>>;
  dauer_sek?: InputMaybe<Number_Filter_Operators>;
  id?: InputMaybe<Number_Filter_Operators>;
  komponist?: InputMaybe<String_Filter_Operators>;
  midi_file?: InputMaybe<Directus_Files_Filter>;
  name?: InputMaybe<String_Filter_Operators>;
  tags?: InputMaybe<Json_Filter_Operators>;
  tags_func?: InputMaybe<Count_Function_Filter_Operators>;
};

export type Freie_Musikstuecke_Mutated = {
  __typename?: 'freie_musikstuecke_mutated';
  data?: Maybe<Freie_Musikstuecke>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Freie_Musikstuecke_Tags_Func = {
  __typename?: 'freie_musikstuecke_tags_func';
  count?: Maybe<Scalars['Int']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type Freie_Musikstuecke_Tags_FuncJsonArgs = {
  path: Scalars['String']['input'];
};

export type Gemeinde = {
  __typename?: 'gemeinde';
  city?: Maybe<Scalars['String']['output']>;
  coordinates?: Maybe<Scalars['JSON']['output']>;
  coordinates_func?: Maybe<Gemeinde_Coordinates_Func>;
  country?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  postal_code?: Maybe<Scalars['String']['output']>;
  service_rhythm?: Maybe<Scalars['JSON']['output']>;
  service_rhythm_func?: Maybe<Gemeinde_Service_Rhythm_Func>;
  sort?: Maybe<Scalars['Int']['output']>;
  street?: Maybe<Scalars['String']['output']>;
  venue?: Maybe<Scalars['String']['output']>;
};

export type Gemeinde_Aggregated = {
  __typename?: 'gemeinde_aggregated';
  avg?: Maybe<Gemeinde_Aggregated_Fields>;
  avgDistinct?: Maybe<Gemeinde_Aggregated_Fields>;
  count?: Maybe<Gemeinde_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Gemeinde_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Gemeinde_Aggregated_Fields>;
  min?: Maybe<Gemeinde_Aggregated_Fields>;
  sum?: Maybe<Gemeinde_Aggregated_Fields>;
  sumDistinct?: Maybe<Gemeinde_Aggregated_Fields>;
};

export type Gemeinde_Aggregated_Count = {
  __typename?: 'gemeinde_aggregated_count';
  city?: Maybe<Scalars['Int']['output']>;
  coordinates?: Maybe<Scalars['Int']['output']>;
  country?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['Int']['output']>;
  postal_code?: Maybe<Scalars['Int']['output']>;
  service_rhythm?: Maybe<Scalars['Int']['output']>;
  sort?: Maybe<Scalars['Int']['output']>;
  street?: Maybe<Scalars['Int']['output']>;
  venue?: Maybe<Scalars['Int']['output']>;
};

export type Gemeinde_Aggregated_Fields = {
  __typename?: 'gemeinde_aggregated_fields';
  sort?: Maybe<Scalars['Float']['output']>;
};

export type Gemeinde_Coordinates_Func = {
  __typename?: 'gemeinde_coordinates_func';
  count?: Maybe<Scalars['Int']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type Gemeinde_Coordinates_FuncJsonArgs = {
  path: Scalars['String']['input'];
};

export type Gemeinde_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Gemeinde_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Gemeinde_Filter>>>;
  city?: InputMaybe<String_Filter_Operators>;
  coordinates?: InputMaybe<Json_Filter_Operators>;
  coordinates_func?: InputMaybe<Count_Function_Filter_Operators>;
  country?: InputMaybe<String_Filter_Operators>;
  id?: InputMaybe<Id_Filter_Operators>;
  name?: InputMaybe<String_Filter_Operators>;
  postal_code?: InputMaybe<String_Filter_Operators>;
  service_rhythm?: InputMaybe<Json_Filter_Operators>;
  service_rhythm_func?: InputMaybe<Count_Function_Filter_Operators>;
  sort?: InputMaybe<Number_Filter_Operators>;
  street?: InputMaybe<String_Filter_Operators>;
  venue?: InputMaybe<String_Filter_Operators>;
};

export type Gemeinde_Mutated = {
  __typename?: 'gemeinde_mutated';
  data?: Maybe<Gemeinde>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Gemeinde_Service_Rhythm_Func = {
  __typename?: 'gemeinde_service_rhythm_func';
  count?: Maybe<Scalars['Int']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type Gemeinde_Service_Rhythm_FuncJsonArgs = {
  path: Scalars['String']['input'];
};

export type Gesangbuchlied = {
  __typename?: 'gesangbuchlied';
  bewertungKleinerKreis?: Maybe<BewertungKleinerKreis>;
  copyright?: Maybe<Scalars['String']['output']>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  externerLink?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  kategorieId?: Maybe<Array<Maybe<Gesangbuchlied_Kategorie>>>;
  kategorieId_func?: Maybe<Count_Functions>;
  /** Der Wert wird automatisch gesetzt, wenn eine Änderung über die Gesangbuch-Webseite im Lied (Text o. Melodie) vorgenommen wurde. Ist nach Bewertung/Sichtung wieder manuell zurück zu setzen. */
  liedHatAenderung?: Maybe<Scalars['Boolean']['output']>;
  liednummer2000?: Maybe<Scalars['Int']['output']>;
  liednummer2026?: Maybe<Scalars['Int']['output']>;
  melodieAutorExtraSuffix?: Maybe<Scalars['String']['output']>;
  melodieGeaendert?: Maybe<Scalars['Boolean']['output']>;
  melodieId?: Maybe<Melodie>;
  midi_intro?: Maybe<Directus_Files>;
  midi_main?: Maybe<Directus_Files>;
  midi_outro?: Maybe<Directus_Files>;
  notentext_mxml?: Maybe<Directus_Files>;
  notentext_svg?: Maybe<Directus_Files>;
  status?: Maybe<Scalars['String']['output']>;
  textAutorExtraSuffix?: Maybe<Scalars['String']['output']>;
  textGeaendert?: Maybe<Scalars['Boolean']['output']>;
  textId?: Maybe<Text>;
  titel?: Maybe<Scalars['String']['output']>;
};


export type GesangbuchliedBewertungKleinerKreisArgs = {
  filter?: InputMaybe<BewertungKleinerKreis_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedKategorieIdArgs = {
  filter?: InputMaybe<Gesangbuchlied_Kategorie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedMelodieIdArgs = {
  filter?: InputMaybe<Melodie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedMidi_IntroArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedMidi_MainArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedMidi_OutroArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedNotentext_MxmlArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedNotentext_SvgArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type GesangbuchliedTextIdArgs = {
  filter?: InputMaybe<Text_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Gesangbuchlied_Aggregated = {
  __typename?: 'gesangbuchlied_aggregated';
  avg?: Maybe<Gesangbuchlied_Aggregated_Fields>;
  avgDistinct?: Maybe<Gesangbuchlied_Aggregated_Fields>;
  count?: Maybe<Gesangbuchlied_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Gesangbuchlied_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Gesangbuchlied_Aggregated_Fields>;
  min?: Maybe<Gesangbuchlied_Aggregated_Fields>;
  sum?: Maybe<Gesangbuchlied_Aggregated_Fields>;
  sumDistinct?: Maybe<Gesangbuchlied_Aggregated_Fields>;
};

export type Gesangbuchlied_Aggregated_Count = {
  __typename?: 'gesangbuchlied_aggregated_count';
  bewertungKleinerKreis?: Maybe<Scalars['Int']['output']>;
  copyright?: Maybe<Scalars['Int']['output']>;
  date_updated?: Maybe<Scalars['Int']['output']>;
  externerLink?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  kategorieId?: Maybe<Scalars['Int']['output']>;
  /** Der Wert wird automatisch gesetzt, wenn eine Änderung über die Gesangbuch-Webseite im Lied (Text o. Melodie) vorgenommen wurde. Ist nach Bewertung/Sichtung wieder manuell zurück zu setzen. */
  liedHatAenderung?: Maybe<Scalars['Int']['output']>;
  liednummer2000?: Maybe<Scalars['Int']['output']>;
  liednummer2026?: Maybe<Scalars['Int']['output']>;
  melodieAutorExtraSuffix?: Maybe<Scalars['Int']['output']>;
  melodieGeaendert?: Maybe<Scalars['Int']['output']>;
  melodieId?: Maybe<Scalars['Int']['output']>;
  midi_intro?: Maybe<Scalars['Int']['output']>;
  midi_main?: Maybe<Scalars['Int']['output']>;
  midi_outro?: Maybe<Scalars['Int']['output']>;
  notentext_mxml?: Maybe<Scalars['Int']['output']>;
  notentext_svg?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['Int']['output']>;
  textAutorExtraSuffix?: Maybe<Scalars['Int']['output']>;
  textGeaendert?: Maybe<Scalars['Int']['output']>;
  textId?: Maybe<Scalars['Int']['output']>;
  titel?: Maybe<Scalars['Int']['output']>;
};

export type Gesangbuchlied_Aggregated_Fields = {
  __typename?: 'gesangbuchlied_aggregated_fields';
  bewertungKleinerKreis?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  liednummer2000?: Maybe<Scalars['Float']['output']>;
  liednummer2026?: Maybe<Scalars['Float']['output']>;
  melodieId?: Maybe<Scalars['Float']['output']>;
  textId?: Maybe<Scalars['Float']['output']>;
};

export type Gesangbuchlied_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Gesangbuchlied_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Gesangbuchlied_Filter>>>;
  bewertungKleinerKreis?: InputMaybe<BewertungKleinerKreis_Filter>;
  copyright?: InputMaybe<String_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  externerLink?: InputMaybe<String_Filter_Operators>;
  id?: InputMaybe<Number_Filter_Operators>;
  kategorieId?: InputMaybe<Gesangbuchlied_Kategorie_Quantifier_Filter>;
  kategorieId_func?: InputMaybe<Count_Function_Filter_Operators>;
  liedHatAenderung?: InputMaybe<Boolean_Filter_Operators>;
  liednummer2000?: InputMaybe<Number_Filter_Operators>;
  liednummer2026?: InputMaybe<Number_Filter_Operators>;
  melodieAutorExtraSuffix?: InputMaybe<String_Filter_Operators>;
  melodieGeaendert?: InputMaybe<Boolean_Filter_Operators>;
  melodieId?: InputMaybe<Melodie_Filter>;
  midi_intro?: InputMaybe<Directus_Files_Filter>;
  midi_main?: InputMaybe<Directus_Files_Filter>;
  midi_outro?: InputMaybe<Directus_Files_Filter>;
  notentext_mxml?: InputMaybe<Directus_Files_Filter>;
  notentext_svg?: InputMaybe<Directus_Files_Filter>;
  status?: InputMaybe<String_Filter_Operators>;
  textAutorExtraSuffix?: InputMaybe<String_Filter_Operators>;
  textGeaendert?: InputMaybe<Boolean_Filter_Operators>;
  textId?: InputMaybe<Text_Filter>;
  titel?: InputMaybe<String_Filter_Operators>;
};

export type Gesangbuchlied_Kategorie = {
  __typename?: 'gesangbuchlied_kategorie';
  gesangbuchlied_id?: Maybe<Gesangbuchlied>;
  id: Scalars['ID']['output'];
  kategorie_id?: Maybe<Kategorie>;
};


export type Gesangbuchlied_KategorieGesangbuchlied_IdArgs = {
  filter?: InputMaybe<Gesangbuchlied_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Gesangbuchlied_KategorieKategorie_IdArgs = {
  filter?: InputMaybe<Kategorie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Gesangbuchlied_Kategorie_Aggregated = {
  __typename?: 'gesangbuchlied_kategorie_aggregated';
  avg?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Fields>;
  avgDistinct?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Fields>;
  count?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Fields>;
  min?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Fields>;
  sum?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Fields>;
  sumDistinct?: Maybe<Gesangbuchlied_Kategorie_Aggregated_Fields>;
};

export type Gesangbuchlied_Kategorie_Aggregated_Count = {
  __typename?: 'gesangbuchlied_kategorie_aggregated_count';
  gesangbuchlied_id?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  kategorie_id?: Maybe<Scalars['Int']['output']>;
};

export type Gesangbuchlied_Kategorie_Aggregated_Fields = {
  __typename?: 'gesangbuchlied_kategorie_aggregated_fields';
  gesangbuchlied_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  kategorie_id?: Maybe<Scalars['Float']['output']>;
};

export type Gesangbuchlied_Kategorie_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Gesangbuchlied_Kategorie_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Gesangbuchlied_Kategorie_Filter>>>;
  gesangbuchlied_id?: InputMaybe<Gesangbuchlied_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  kategorie_id?: InputMaybe<Kategorie_Filter>;
};

export type Gesangbuchlied_Kategorie_Mutated = {
  __typename?: 'gesangbuchlied_kategorie_mutated';
  data?: Maybe<Gesangbuchlied_Kategorie>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Gesangbuchlied_Kategorie_Quantifier_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Gesangbuchlied_Kategorie_Filter>>>;
  _none?: InputMaybe<Gesangbuchlied_Kategorie_Filter>;
  _or?: InputMaybe<Array<InputMaybe<Gesangbuchlied_Kategorie_Filter>>>;
  _some?: InputMaybe<Gesangbuchlied_Kategorie_Filter>;
  gesangbuchlied_id?: InputMaybe<Gesangbuchlied_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  kategorie_id?: InputMaybe<Kategorie_Filter>;
};

export type Gesangbuchlied_Mutated = {
  __typename?: 'gesangbuchlied_mutated';
  data?: Maybe<Gesangbuchlied>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Id_Filter_Operators = {
  _contains?: InputMaybe<Scalars['ID']['input']>;
  _empty?: InputMaybe<Scalars['Boolean']['input']>;
  _ends_with?: InputMaybe<Scalars['ID']['input']>;
  _eq?: InputMaybe<Scalars['ID']['input']>;
  _icontains?: InputMaybe<Scalars['ID']['input']>;
  _iends_with?: InputMaybe<Scalars['ID']['input']>;
  _in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  _istarts_with?: InputMaybe<Scalars['ID']['input']>;
  _ncontains?: InputMaybe<Scalars['ID']['input']>;
  _nempty?: InputMaybe<Scalars['Boolean']['input']>;
  _nends_with?: InputMaybe<Scalars['ID']['input']>;
  _neq?: InputMaybe<Scalars['ID']['input']>;
  _niends_with?: InputMaybe<Scalars['ID']['input']>;
  _nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  _nistarts_with?: InputMaybe<Scalars['ID']['input']>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _nstarts_with?: InputMaybe<Scalars['ID']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
  _starts_with?: InputMaybe<Scalars['ID']['input']>;
};

export type Json_Filter_Operators = {
  _json?: InputMaybe<Scalars['GraphQLJsonFilter']['input']>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Kategorie = {
  __typename?: 'kategorie';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  typ?: Maybe<Scalars['String']['output']>;
};

export type Kategorie_Aggregated = {
  __typename?: 'kategorie_aggregated';
  avg?: Maybe<Kategorie_Aggregated_Fields>;
  avgDistinct?: Maybe<Kategorie_Aggregated_Fields>;
  count?: Maybe<Kategorie_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Kategorie_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Kategorie_Aggregated_Fields>;
  min?: Maybe<Kategorie_Aggregated_Fields>;
  sum?: Maybe<Kategorie_Aggregated_Fields>;
  sumDistinct?: Maybe<Kategorie_Aggregated_Fields>;
};

export type Kategorie_Aggregated_Count = {
  __typename?: 'kategorie_aggregated_count';
  id?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['Int']['output']>;
  typ?: Maybe<Scalars['Int']['output']>;
};

export type Kategorie_Aggregated_Fields = {
  __typename?: 'kategorie_aggregated_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

export type Kategorie_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Kategorie_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Kategorie_Filter>>>;
  id?: InputMaybe<Number_Filter_Operators>;
  name?: InputMaybe<String_Filter_Operators>;
  typ?: InputMaybe<String_Filter_Operators>;
};

export type Kategorie_Mutated = {
  __typename?: 'kategorie_mutated';
  data?: Maybe<Kategorie>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Melodie = {
  __typename?: 'melodie';
  autorId?: Maybe<Array<Maybe<Melodie_Autor>>>;
  autorId_func?: Maybe<Count_Functions>;
  choralbuchNummer?: Maybe<Scalars['Int']['output']>;
  copyright?: Maybe<Scalars['String']['output']>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  noten?: Maybe<Array<Maybe<Melodie_Files>>>;
  noten_func?: Maybe<Count_Functions>;
  titel?: Maybe<Scalars['String']['output']>;
};


export type MelodieAutorIdArgs = {
  filter?: InputMaybe<Melodie_Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type MelodieNotenArgs = {
  filter?: InputMaybe<Melodie_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Melodie_Aggregated = {
  __typename?: 'melodie_aggregated';
  avg?: Maybe<Melodie_Aggregated_Fields>;
  avgDistinct?: Maybe<Melodie_Aggregated_Fields>;
  count?: Maybe<Melodie_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Melodie_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Melodie_Aggregated_Fields>;
  min?: Maybe<Melodie_Aggregated_Fields>;
  sum?: Maybe<Melodie_Aggregated_Fields>;
  sumDistinct?: Maybe<Melodie_Aggregated_Fields>;
};

export type Melodie_Aggregated_Count = {
  __typename?: 'melodie_aggregated_count';
  autorId?: Maybe<Scalars['Int']['output']>;
  choralbuchNummer?: Maybe<Scalars['Int']['output']>;
  copyright?: Maybe<Scalars['Int']['output']>;
  date_updated?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  noten?: Maybe<Scalars['Int']['output']>;
  titel?: Maybe<Scalars['Int']['output']>;
};

export type Melodie_Aggregated_Fields = {
  __typename?: 'melodie_aggregated_fields';
  choralbuchNummer?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

export type Melodie_Autor = {
  __typename?: 'melodie_autor';
  autorPrefix?: Maybe<Scalars['String']['output']>;
  autorSuffix?: Maybe<Scalars['String']['output']>;
  autor_id?: Maybe<Autor>;
  id: Scalars['ID']['output'];
  melodie_id?: Maybe<Melodie>;
};


export type Melodie_AutorAutor_IdArgs = {
  filter?: InputMaybe<Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Melodie_AutorMelodie_IdArgs = {
  filter?: InputMaybe<Melodie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Melodie_Autor_Aggregated = {
  __typename?: 'melodie_autor_aggregated';
  avg?: Maybe<Melodie_Autor_Aggregated_Fields>;
  avgDistinct?: Maybe<Melodie_Autor_Aggregated_Fields>;
  count?: Maybe<Melodie_Autor_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Melodie_Autor_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Melodie_Autor_Aggregated_Fields>;
  min?: Maybe<Melodie_Autor_Aggregated_Fields>;
  sum?: Maybe<Melodie_Autor_Aggregated_Fields>;
  sumDistinct?: Maybe<Melodie_Autor_Aggregated_Fields>;
};

export type Melodie_Autor_Aggregated_Count = {
  __typename?: 'melodie_autor_aggregated_count';
  autorPrefix?: Maybe<Scalars['Int']['output']>;
  autorSuffix?: Maybe<Scalars['Int']['output']>;
  autor_id?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  melodie_id?: Maybe<Scalars['Int']['output']>;
};

export type Melodie_Autor_Aggregated_Fields = {
  __typename?: 'melodie_autor_aggregated_fields';
  autor_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  melodie_id?: Maybe<Scalars['Float']['output']>;
};

export type Melodie_Autor_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Melodie_Autor_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Melodie_Autor_Filter>>>;
  autorPrefix?: InputMaybe<String_Filter_Operators>;
  autorSuffix?: InputMaybe<String_Filter_Operators>;
  autor_id?: InputMaybe<Autor_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  melodie_id?: InputMaybe<Melodie_Filter>;
};

export type Melodie_Autor_Mutated = {
  __typename?: 'melodie_autor_mutated';
  data?: Maybe<Melodie_Autor>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Melodie_Autor_Quantifier_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Melodie_Autor_Filter>>>;
  _none?: InputMaybe<Melodie_Autor_Filter>;
  _or?: InputMaybe<Array<InputMaybe<Melodie_Autor_Filter>>>;
  _some?: InputMaybe<Melodie_Autor_Filter>;
  autorPrefix?: InputMaybe<String_Filter_Operators>;
  autorSuffix?: InputMaybe<String_Filter_Operators>;
  autor_id?: InputMaybe<Autor_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  melodie_id?: InputMaybe<Melodie_Filter>;
};

export type Melodie_Files = {
  __typename?: 'melodie_files';
  directus_files_id?: Maybe<Directus_Files>;
  id: Scalars['ID']['output'];
  melodie_id?: Maybe<Melodie>;
};


export type Melodie_FilesDirectus_Files_IdArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Melodie_FilesMelodie_IdArgs = {
  filter?: InputMaybe<Melodie_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Melodie_Files_Aggregated = {
  __typename?: 'melodie_files_aggregated';
  avg?: Maybe<Melodie_Files_Aggregated_Fields>;
  avgDistinct?: Maybe<Melodie_Files_Aggregated_Fields>;
  count?: Maybe<Melodie_Files_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Melodie_Files_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Melodie_Files_Aggregated_Fields>;
  min?: Maybe<Melodie_Files_Aggregated_Fields>;
  sum?: Maybe<Melodie_Files_Aggregated_Fields>;
  sumDistinct?: Maybe<Melodie_Files_Aggregated_Fields>;
};

export type Melodie_Files_Aggregated_Count = {
  __typename?: 'melodie_files_aggregated_count';
  directus_files_id?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  melodie_id?: Maybe<Scalars['Int']['output']>;
};

export type Melodie_Files_Aggregated_Fields = {
  __typename?: 'melodie_files_aggregated_fields';
  id?: Maybe<Scalars['Float']['output']>;
  melodie_id?: Maybe<Scalars['Float']['output']>;
};

export type Melodie_Files_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Melodie_Files_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Melodie_Files_Filter>>>;
  directus_files_id?: InputMaybe<Directus_Files_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  melodie_id?: InputMaybe<Melodie_Filter>;
};

export type Melodie_Files_Mutated = {
  __typename?: 'melodie_files_mutated';
  data?: Maybe<Melodie_Files>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Melodie_Files_Quantifier_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Melodie_Files_Filter>>>;
  _none?: InputMaybe<Melodie_Files_Filter>;
  _or?: InputMaybe<Array<InputMaybe<Melodie_Files_Filter>>>;
  _some?: InputMaybe<Melodie_Files_Filter>;
  directus_files_id?: InputMaybe<Directus_Files_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  melodie_id?: InputMaybe<Melodie_Filter>;
};

export type Melodie_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Melodie_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Melodie_Filter>>>;
  autorId?: InputMaybe<Melodie_Autor_Quantifier_Filter>;
  autorId_func?: InputMaybe<Count_Function_Filter_Operators>;
  choralbuchNummer?: InputMaybe<Number_Filter_Operators>;
  copyright?: InputMaybe<String_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  id?: InputMaybe<Number_Filter_Operators>;
  noten?: InputMaybe<Melodie_Files_Quantifier_Filter>;
  noten_func?: InputMaybe<Count_Function_Filter_Operators>;
  titel?: InputMaybe<String_Filter_Operators>;
};

export type Melodie_Mutated = {
  __typename?: 'melodie_mutated';
  data?: Maybe<Melodie>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Number_Filter_Operators = {
  _between?: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _eq?: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _gt?: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _gte?: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _in?: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _lt?: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _lte?: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _nbetween?: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _neq?: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _nin?: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Settings = {
  __typename?: 'settings';
  id: Scalars['ID']['output'];
  soundfont?: Maybe<Directus_Files>;
};


export type SettingsSoundfontArgs = {
  filter?: InputMaybe<Directus_Files_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Settings_Mutated = {
  __typename?: 'settings_mutated';
  data?: Maybe<Settings>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type String_Filter_Operators = {
  _contains?: InputMaybe<Scalars['String']['input']>;
  _empty?: InputMaybe<Scalars['Boolean']['input']>;
  _ends_with?: InputMaybe<Scalars['String']['input']>;
  _eq?: InputMaybe<Scalars['String']['input']>;
  _icontains?: InputMaybe<Scalars['String']['input']>;
  _iends_with?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _istarts_with?: InputMaybe<Scalars['String']['input']>;
  _ncontains?: InputMaybe<Scalars['String']['input']>;
  _nempty?: InputMaybe<Scalars['Boolean']['input']>;
  _nends_with?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  _niends_with?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _nistarts_with?: InputMaybe<Scalars['String']['input']>;
  _nnull?: InputMaybe<Scalars['Boolean']['input']>;
  _nstarts_with?: InputMaybe<Scalars['String']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
  _starts_with?: InputMaybe<Scalars['String']['input']>;
};

export type Text = {
  __typename?: 'text';
  autorId?: Maybe<Array<Maybe<Text_Autor>>>;
  autorId_func?: Maybe<Count_Functions>;
  copyright?: Maybe<Scalars['String']['output']>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  strophenEinzeln?: Maybe<Scalars['JSON']['output']>;
  strophenEinzeln_func?: Maybe<Text_StrophenEinzeln_Func>;
};


export type TextAutorIdArgs = {
  filter?: InputMaybe<Text_Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Text_Aggregated = {
  __typename?: 'text_aggregated';
  avg?: Maybe<Text_Aggregated_Fields>;
  avgDistinct?: Maybe<Text_Aggregated_Fields>;
  count?: Maybe<Text_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Text_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Text_Aggregated_Fields>;
  min?: Maybe<Text_Aggregated_Fields>;
  sum?: Maybe<Text_Aggregated_Fields>;
  sumDistinct?: Maybe<Text_Aggregated_Fields>;
};

export type Text_Aggregated_Count = {
  __typename?: 'text_aggregated_count';
  autorId?: Maybe<Scalars['Int']['output']>;
  copyright?: Maybe<Scalars['Int']['output']>;
  date_updated?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  strophenEinzeln?: Maybe<Scalars['Int']['output']>;
};

export type Text_Aggregated_Fields = {
  __typename?: 'text_aggregated_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

export type Text_Autor = {
  __typename?: 'text_autor';
  autorPrefix?: Maybe<Scalars['String']['output']>;
  autorSuffix?: Maybe<Scalars['String']['output']>;
  autor_id?: Maybe<Autor>;
  id: Scalars['ID']['output'];
  text_id?: Maybe<Text>;
};


export type Text_AutorAutor_IdArgs = {
  filter?: InputMaybe<Autor_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Text_AutorText_IdArgs = {
  filter?: InputMaybe<Text_Filter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Text_Autor_Aggregated = {
  __typename?: 'text_autor_aggregated';
  avg?: Maybe<Text_Autor_Aggregated_Fields>;
  avgDistinct?: Maybe<Text_Autor_Aggregated_Fields>;
  count?: Maybe<Text_Autor_Aggregated_Count>;
  countAll?: Maybe<Scalars['Int']['output']>;
  countDistinct?: Maybe<Text_Autor_Aggregated_Count>;
  group?: Maybe<Scalars['JSON']['output']>;
  max?: Maybe<Text_Autor_Aggregated_Fields>;
  min?: Maybe<Text_Autor_Aggregated_Fields>;
  sum?: Maybe<Text_Autor_Aggregated_Fields>;
  sumDistinct?: Maybe<Text_Autor_Aggregated_Fields>;
};

export type Text_Autor_Aggregated_Count = {
  __typename?: 'text_autor_aggregated_count';
  autorPrefix?: Maybe<Scalars['Int']['output']>;
  autorSuffix?: Maybe<Scalars['Int']['output']>;
  autor_id?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  text_id?: Maybe<Scalars['Int']['output']>;
};

export type Text_Autor_Aggregated_Fields = {
  __typename?: 'text_autor_aggregated_fields';
  autor_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  text_id?: Maybe<Scalars['Float']['output']>;
};

export type Text_Autor_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Text_Autor_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Text_Autor_Filter>>>;
  autorPrefix?: InputMaybe<String_Filter_Operators>;
  autorSuffix?: InputMaybe<String_Filter_Operators>;
  autor_id?: InputMaybe<Autor_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  text_id?: InputMaybe<Text_Filter>;
};

export type Text_Autor_Mutated = {
  __typename?: 'text_autor_mutated';
  data?: Maybe<Text_Autor>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Text_Autor_Quantifier_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Text_Autor_Filter>>>;
  _none?: InputMaybe<Text_Autor_Filter>;
  _or?: InputMaybe<Array<InputMaybe<Text_Autor_Filter>>>;
  _some?: InputMaybe<Text_Autor_Filter>;
  autorPrefix?: InputMaybe<String_Filter_Operators>;
  autorSuffix?: InputMaybe<String_Filter_Operators>;
  autor_id?: InputMaybe<Autor_Filter>;
  id?: InputMaybe<Number_Filter_Operators>;
  text_id?: InputMaybe<Text_Filter>;
};

export type Text_Filter = {
  _and?: InputMaybe<Array<InputMaybe<Text_Filter>>>;
  _or?: InputMaybe<Array<InputMaybe<Text_Filter>>>;
  autorId?: InputMaybe<Text_Autor_Quantifier_Filter>;
  autorId_func?: InputMaybe<Count_Function_Filter_Operators>;
  copyright?: InputMaybe<String_Filter_Operators>;
  date_updated?: InputMaybe<Date_Filter_Operators>;
  date_updated_func?: InputMaybe<Datetime_Function_Filter_Operators>;
  id?: InputMaybe<Number_Filter_Operators>;
  strophenEinzeln?: InputMaybe<Json_Filter_Operators>;
  strophenEinzeln_func?: InputMaybe<Count_Function_Filter_Operators>;
};

export type Text_Mutated = {
  __typename?: 'text_mutated';
  data?: Maybe<Text>;
  event?: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Text_StrophenEinzeln_Func = {
  __typename?: 'text_strophenEinzeln_func';
  count?: Maybe<Scalars['Int']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type Text_StrophenEinzeln_FuncJsonArgs = {
  path: Scalars['String']['input'];
};

export type Time_Function_Filter_Operators = {
  hour?: InputMaybe<Number_Filter_Operators>;
  minute?: InputMaybe<Number_Filter_Operators>;
  second?: InputMaybe<Number_Filter_Operators>;
};

export type Time_Functions = {
  __typename?: 'time_functions';
  hour?: Maybe<Scalars['Int']['output']>;
  minute?: Maybe<Scalars['Int']['output']>;
  second?: Maybe<Scalars['Int']['output']>;
};

export type Update_App_Liste_Eintrag_Input = {
  id?: InputMaybe<Scalars['ID']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  linked_list?: InputMaybe<Update_App_Liste_Input>;
  list?: InputMaybe<Update_App_Liste_Input>;
  note?: InputMaybe<Scalars['String']['input']>;
  /** Von der Gottesdienstleitung gesetzt. Nur offizielle Einträge sehen die Mitglieder. */
  official?: InputMaybe<Scalars['Boolean']['input']>;
  /** Sortierschlüssel (fractional index): Verschieben ändert nur diese Zeile. */
  position?: InputMaybe<Scalars['String']['input']>;
  /** Pfad im Werk, z. B. joh/3/16. */
  ref?: InputMaybe<Scalars['String']['input']>;
  /** Ende eines Bereichs, z. B. joh/3/18. */
  ref_end?: InputMaybe<Scalars['String']['input']>;
  song?: InputMaybe<Scalars['Int']['input']>;
  /** Gesungene Strophen; leer heißt alle. */
  verses?: InputMaybe<Scalars['JSON']['input']>;
  /** Welcher Text, z. B. bibel. */
  work?: InputMaybe<Scalars['String']['input']>;
};

export type Update_App_Liste_Input = {
  date?: InputMaybe<Scalars['Date']['input']>;
  emoji?: InputMaybe<Scalars['String']['input']>;
  entries?: InputMaybe<Array<InputMaybe<Update_App_Liste_Eintrag_Input>>>;
  /** Der Ort des Ablaufs. */
  gemeinde?: InputMaybe<Scalars['ID']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  /** Private Abläufe ohne Häkchen werden in der Nacht nach ihrem Tag gelöscht. */
  keep?: InputMaybe<Scalars['Boolean']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  service_type?: InputMaybe<Scalars['String']['input']>;
  /** Nur die Gottesdienstleitung setzt Entwurf oder Veröffentlicht. */
  status?: InputMaybe<Scalars['String']['input']>;
  time?: InputMaybe<Scalars['Date']['input']>;
};

export type Update_App_Markierung_Input = {
  color?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  read_at?: InputMaybe<Scalars['Date']['input']>;
  ref?: InputMaybe<Scalars['String']['input']>;
  work?: InputMaybe<Scalars['String']['input']>;
};

export type Version_App_Liste = {
  __typename?: 'version_app_liste';
  date?: Maybe<Scalars['Date']['output']>;
  emoji?: Maybe<Scalars['String']['output']>;
  entries?: Maybe<Scalars['JSON']['output']>;
  /** Der Ort des Ablaufs. */
  gemeinde?: Maybe<Scalars['ID']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  /** Private Abläufe ohne Häkchen werden in der Nacht nach ihrem Tag gelöscht. */
  keep?: Maybe<Scalars['Boolean']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  service_type?: Maybe<Scalars['String']['output']>;
  /** Nur die Gottesdienstleitung setzt Entwurf oder Veröffentlicht. */
  status?: Maybe<Scalars['String']['output']>;
  time?: Maybe<Scalars['Date']['output']>;
};

export type Version_App_Liste_Eintrag = {
  __typename?: 'version_app_liste_eintrag';
  id?: Maybe<Scalars['ID']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  linked_list?: Maybe<Scalars['JSON']['output']>;
  list?: Maybe<Scalars['JSON']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  /** Von der Gottesdienstleitung gesetzt. Nur offizielle Einträge sehen die Mitglieder. */
  official?: Maybe<Scalars['Boolean']['output']>;
  /** Sortierschlüssel (fractional index): Verschieben ändert nur diese Zeile. */
  position?: Maybe<Scalars['String']['output']>;
  /** Pfad im Werk, z. B. joh/3/16. */
  ref?: Maybe<Scalars['String']['output']>;
  /** Ende eines Bereichs, z. B. joh/3/18. */
  ref_end?: Maybe<Scalars['String']['output']>;
  song?: Maybe<Scalars['Int']['output']>;
  /** Gesungene Strophen; leer heißt alle. */
  verses?: Maybe<Scalars['JSON']['output']>;
  /** Welcher Text, z. B. bibel. */
  work?: Maybe<Scalars['String']['output']>;
};

export type Version_App_Markierung = {
  __typename?: 'version_app_markierung';
  color?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  read_at?: Maybe<Scalars['Date']['output']>;
  ref?: Maybe<Scalars['String']['output']>;
  work?: Maybe<Scalars['String']['output']>;
};

export type Version_Autor = {
  __typename?: 'version_autor';
  geburtsjahr?: Maybe<Scalars['Int']['output']>;
  geburtsjahrePrefix?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  nachname?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  sterbejahr?: Maybe<Scalars['Int']['output']>;
  sterbejahrPrefix?: Maybe<Scalars['String']['output']>;
  vorname?: Maybe<Scalars['String']['output']>;
};

export type Version_BewertungKleinerKreis = {
  __typename?: 'version_bewertungKleinerKreis';
  bezeichner?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  rangfolge?: Maybe<Scalars['Int']['output']>;
};

export type Version_Freie_Musikstuecke = {
  __typename?: 'version_freie_musikstuecke';
  dauer_sek?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  komponist?: Maybe<Scalars['String']['output']>;
  midi_file?: Maybe<Scalars['JSON']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<Scalars['JSON']['output']>;
  tags_func?: Maybe<Freie_Musikstuecke_Tags_Func>;
};

export type Version_Gemeinde = {
  __typename?: 'version_gemeinde';
  city?: Maybe<Scalars['String']['output']>;
  coordinates?: Maybe<Scalars['JSON']['output']>;
  coordinates_func?: Maybe<Gemeinde_Coordinates_Func>;
  country?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  postal_code?: Maybe<Scalars['String']['output']>;
  service_rhythm?: Maybe<Scalars['JSON']['output']>;
  service_rhythm_func?: Maybe<Gemeinde_Service_Rhythm_Func>;
  sort?: Maybe<Scalars['Int']['output']>;
  street?: Maybe<Scalars['String']['output']>;
  venue?: Maybe<Scalars['String']['output']>;
};

export type Version_Gesangbuchlied = {
  __typename?: 'version_gesangbuchlied';
  bewertungKleinerKreis?: Maybe<Scalars['JSON']['output']>;
  copyright?: Maybe<Scalars['String']['output']>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  externerLink?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  kategorieId?: Maybe<Scalars['JSON']['output']>;
  kategorieId_func?: Maybe<Count_Functions>;
  /** Der Wert wird automatisch gesetzt, wenn eine Änderung über die Gesangbuch-Webseite im Lied (Text o. Melodie) vorgenommen wurde. Ist nach Bewertung/Sichtung wieder manuell zurück zu setzen. */
  liedHatAenderung?: Maybe<Scalars['Boolean']['output']>;
  liednummer2000?: Maybe<Scalars['Int']['output']>;
  liednummer2026?: Maybe<Scalars['Int']['output']>;
  melodieAutorExtraSuffix?: Maybe<Scalars['String']['output']>;
  melodieGeaendert?: Maybe<Scalars['Boolean']['output']>;
  melodieId?: Maybe<Scalars['JSON']['output']>;
  midi_intro?: Maybe<Scalars['JSON']['output']>;
  midi_main?: Maybe<Scalars['JSON']['output']>;
  midi_outro?: Maybe<Scalars['JSON']['output']>;
  notentext_mxml?: Maybe<Scalars['JSON']['output']>;
  notentext_svg?: Maybe<Scalars['JSON']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  textAutorExtraSuffix?: Maybe<Scalars['String']['output']>;
  textGeaendert?: Maybe<Scalars['Boolean']['output']>;
  textId?: Maybe<Scalars['JSON']['output']>;
  titel?: Maybe<Scalars['String']['output']>;
};

export type Version_Gesangbuchlied_Kategorie = {
  __typename?: 'version_gesangbuchlied_kategorie';
  gesangbuchlied_id?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  kategorie_id?: Maybe<Scalars['JSON']['output']>;
};

export type Version_Kategorie = {
  __typename?: 'version_kategorie';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  typ?: Maybe<Scalars['String']['output']>;
};

export type Version_Melodie = {
  __typename?: 'version_melodie';
  autorId?: Maybe<Scalars['JSON']['output']>;
  autorId_func?: Maybe<Count_Functions>;
  choralbuchNummer?: Maybe<Scalars['Int']['output']>;
  copyright?: Maybe<Scalars['String']['output']>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  noten?: Maybe<Scalars['JSON']['output']>;
  noten_func?: Maybe<Count_Functions>;
  titel?: Maybe<Scalars['String']['output']>;
};

export type Version_Melodie_Autor = {
  __typename?: 'version_melodie_autor';
  autorPrefix?: Maybe<Scalars['String']['output']>;
  autorSuffix?: Maybe<Scalars['String']['output']>;
  autor_id?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  melodie_id?: Maybe<Scalars['JSON']['output']>;
};

export type Version_Melodie_Files = {
  __typename?: 'version_melodie_files';
  directus_files_id?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  melodie_id?: Maybe<Scalars['JSON']['output']>;
};

export type Version_Settings = {
  __typename?: 'version_settings';
  id: Scalars['ID']['output'];
  soundfont?: Maybe<Scalars['JSON']['output']>;
};

export type Version_Text = {
  __typename?: 'version_text';
  autorId?: Maybe<Scalars['JSON']['output']>;
  autorId_func?: Maybe<Count_Functions>;
  copyright?: Maybe<Scalars['String']['output']>;
  date_updated?: Maybe<Scalars['Date']['output']>;
  date_updated_func?: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  strophenEinzeln?: Maybe<Scalars['JSON']['output']>;
  strophenEinzeln_func?: Maybe<Text_StrophenEinzeln_Func>;
};

export type Version_Text_Autor = {
  __typename?: 'version_text_autor';
  autorPrefix?: Maybe<Scalars['String']['output']>;
  autorSuffix?: Maybe<Scalars['String']['output']>;
  autor_id?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  text_id?: Maybe<Scalars['JSON']['output']>;
};
