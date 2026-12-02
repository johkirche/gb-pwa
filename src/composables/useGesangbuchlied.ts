import { query } from "gql-query-builder";

import { type Ref, computed, unref } from "vue";

import type { Gesangbuchlied, Gesangbuchlied_Filter } from "@/gql/graphql";

import { createAuthHeaders, makeGraphQLRequest } from "@/composables/useGraphQL";

// The transport, and the error classes callers `instanceof` against, live in
// useGraphQL.ts so the stats store shares them (#32). Re-exported here because
// existing callers import them from this module.
export { GraphQLRequestError, NoSessionError } from "@/composables/useGraphQL";

export const useGesangbuchlied = () => {
  const fileFields = ["id", "title", "type", "filename_download", "filesize"];

  const autorFields = ["geburtsjahr", "id", "nachname", "status", "sterbejahr", "vorname"];

  // Common fields for gesangbuchlied queries.
  //
  // Only fields the member roles may read belong here. Directus rejects the
  // WHOLE GraphQL query when one selected field is not readable for the
  // caller's role, so an editorial-only field (einreicherName, linkCloud,
  // rueckfrageAutor) would make every song list fail for a normal member.
  const getGesangbuchliedFields = () => [
    "id",
    "status",
    "titel",
    "date_updated",
    "externerLink",
    "liedHatAenderung",
    "liednummer2000",
    "liednummer2026",
    "melodieGeaendert",
    "textGeaendert",
    { midi_intro: fileFields },
    { midi_main: fileFields },
    { midi_outro: fileFields },
    {
      kategorieId: [
        "id",
        {
          kategorie_id: ["id", "name", "typ"],
        },
      ],
    },
    {
      melodieId: [
        "id",
        {
          noten: [
            "id",
            {
              directus_files_id: fileFields,
            },
          ],
        },
        {
          autorId: [
            "id",
            {
              autor_id: autorFields,
            },
          ],
        },
      ],
    },
    {
      textId: [
        "id",
        "strophenEinzeln",
        {
          autorId: [
            "id",
            {
              autor_id: autorFields,
            },
          ],
        },
      ],
    },
  ];

  // Build query for fetching gesangbuchlied list
  const buildGesangbuchliedQuery = (variables: {
    limit?: number;
    offset?: number;
    filter?: Gesangbuchlied_Filter | null;
    sort?: string[] | null;
  }) => {
    const queryVars: Record<string, { value: unknown; type: string }> = {};

    if (variables.limit !== undefined) {
      queryVars.limit = { value: variables.limit, type: "Int" };
    }
    if (variables.offset !== undefined) {
      queryVars.offset = { value: variables.offset, type: "Int" };
    }
    if (variables.filter !== undefined && variables.filter !== null) {
      queryVars.filter = {
        value: variables.filter,
        type: "gesangbuchlied_filter",
      };
    }
    if (variables.sort !== undefined && variables.sort !== null) {
      queryVars.sort = {
        value: variables.sort,
        type: "[String]",
      };
    }
    return query({
      operation: "gesangbuchlied",
      variables: queryVars,
      fields: getGesangbuchliedFields(),
    });
  };

  // Build query for fetching single gesangbuchlied by ID
  const buildGesangbuchliedByIdQuery = (id: string | number) => {
    return query({
      operation: "gesangbuchlied_by_id",
      variables: {
        id: { value: id, type: "ID!" },
      },
      fields: getGesangbuchliedFields(),
    });
  };

  /**
   * Direct async query for gesangbuchlied - perfect for button clicks and imperative calls
   * Uses axios with automatic token refresh via DirectusApi fallback
   */
  const queryGesangbuchlied = async (variables: {
    limit?: number;
    offset?: number;
    filter?: Gesangbuchlied_Filter | null;
    sort?: string[] | null;
  }): Promise<Gesangbuchlied[]> => {
    const queryBuilder = buildGesangbuchliedQuery({
      limit: variables.limit || 100,
      offset: variables.offset || 0,
      filter: variables.filter || null,
      sort: variables.sort || null,
    });

    try {
      const response = await makeGraphQLRequest<{
        data: {
          gesangbuchlied: Gesangbuchlied[];
        };
      }>(queryBuilder);

      return response.data?.gesangbuchlied || [];
    } catch (error) {
      console.error("Error fetching gesangbuchlied:", error);
      throw error;
    }
  };

  /**
   * Direct async query for single gesangbuchlied by ID
   * Uses axios with automatic token refresh via DirectusApi fallback
   */
  const queryGesangbuchliedById = async (id: string | number): Promise<Gesangbuchlied | null> => {
    const queryBuilder = buildGesangbuchliedByIdQuery(id);

    try {
      const response = await makeGraphQLRequest<{
        data: {
          gesangbuchlied_by_id: Gesangbuchlied;
        };
      }>(queryBuilder);

      return response.data?.gesangbuchlied_by_id || null;
    } catch (error) {
      console.error("Error fetching gesangbuchlied by ID:", error);
      throw error;
    }
  };

  /**
   * Fetch all gesangbuchlied with optional filtering
   * Uses direct axios call with proper authentication
   */
  const fetchGesangbuchlied = async (options?: {
    limit?: number;
    offset?: number;
    filter?: Gesangbuchlied_Filter | null;
    sort?: string[] | null;
  }): Promise<Gesangbuchlied[]> => {
    const variables = {
      limit: options?.limit || 100,
      offset: options?.offset || 0,
      filter: options?.filter || null,
      sort: options?.sort || null,
    };

    return await queryGesangbuchlied(variables);
  };

  /**
   * Fetch a single gesangbuchlied by ID
   * Uses direct axios call with proper authentication
   */
  const fetchGesangbuchliedById = async (id: string | number): Promise<Gesangbuchlied | null> => {
    return await queryGesangbuchliedById(id);
  };

  /**
   * Reactive computed properties for gesangbuchlied
   * Note: These are now simple wrappers around the async functions
   * For true reactivity, you might want to use a different approach like composables with refs
   */
  const useGesangbuchliedQuery = (options?: {
    limit?: number;
    offset?: number;
    filter?: Gesangbuchlied_Filter | null;
  }) => {
    // For now, return the async function - you may want to implement proper reactivity later
    return {
      queryGesangbuchlied: () => queryGesangbuchlied(options || {}),
    };
  };

  /**
   * Reactive computed properties for single gesangbuchlied
   * Note: These are now simple wrappers around the async functions
   * For true reactivity, you might want to use a different approach like composables with refs
   */
  const useGesangbuchliedByIdQuery = (id: Ref<string | number> | string | number) => {
    const idRef = computed(() => unref(id));

    return {
      queryGesangbuchliedById: () => queryGesangbuchliedById(idRef.value),
    };
  };

  /**
   * Direct async query for multiple gesangbuchlied by IDs
   * Uses axios with automatic token refresh via DirectusApi fallback
   */
  const queryGesangbuchliedByIds = async (ids: string[]): Promise<Gesangbuchlied[]> => {
    if (ids.length === 0) return [];

    const filter = {
      id: { _in: ids },
    };

    const queryBuilder = buildGesangbuchliedQuery({
      filter,
      limit: ids.length,
      sort: null,
    });

    try {
      const response = await makeGraphQLRequest<{
        data: {
          gesangbuchlied: Gesangbuchlied[];
        };
      }>(queryBuilder);

      return response.data?.gesangbuchlied || [];
    } catch (error) {
      console.error("Error fetching gesangbuchlied by IDs:", error);
      throw error;
    }
  };

  return {
    // Direct async methods with axios and automatic token refresh
    queryGesangbuchlied,
    queryGesangbuchliedById,
    queryGesangbuchliedByIds,

    // Methods using direct axios calls
    fetchGesangbuchlied,
    fetchGesangbuchliedById,

    // Simplified reactive composables (you may want to enhance these later)
    useGesangbuchliedQuery,
    useGesangbuchliedByIdQuery,

    // Utility functions
    createAuthHeaders,
    makeGraphQLRequest,
  };
};
