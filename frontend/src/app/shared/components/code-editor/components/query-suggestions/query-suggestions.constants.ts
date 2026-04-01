export interface QuerySuggestion {
  labelKey: string;
  query: string;
}

export const QUERY_SUGGESTIONS: QuerySuggestion[] = [
  {
    labelKey: 'codeEditor.suggestions.selectingFields',
    query: `SELECT lastEvent.action, severity
            FROM v11-alert-*
            LIMIT 20;`
  },
  {
    labelKey: 'codeEditor.suggestions.filteringByFieldValue',
    query: `SELECT *
            FROM v11-alert-*
            WHERE severityLabel = 'Low';`
  },
  {
    labelKey: 'codeEditor.suggestions.filteringByTimeRange24Hours',
    query: `SELECT *
            FROM v11-alert-*
            WHERE @timestamp BETWEEN DATE_SUB(NOW(), INTERVAL 24 HOUR) AND NOW();`
  },
  {
    labelKey: 'codeEditor.suggestions.filteringByTimeRange30Days',
    query: `SELECT @timestamp
            FROM v11-log-*
            WHERE @timestamp BETWEEN DATE_SUB(NOW(), INTERVAL 30 DAY) AND NOW()
            ORDER BY @timestamp DESC
            LIMIT 5;`
  },
  {
    labelKey: 'codeEditor.suggestions.selectingNestedField',
    query: `SELECT lastEvent.action AS action
            FROM v11-alert-*
            LIMIT 5;`
  },
  {
    labelKey: 'codeEditor.suggestions.usingAggregationsCount',
    query: `SELECT lastEvent.action AS action, COUNT(*) AS total
            FROM v11-alert-*
            WHERE @timestamp BETWEEN DATE_SUB(NOW(), INTERVAL 30 DAY) AND NOW()
            GROUP BY action
            ORDER BY total DESC
            LIMIT 10;`
  },
  {
    labelKey: 'codeEditor.suggestions.usingAggregationsMax',
    query: `SELECT lastEvent.action AS action, MAX(@timestamp) AS lastSeen
            FROM v11-alert-*
            GROUP BY action;`
  },
  {
    labelKey: 'codeEditor.suggestions.groupingEventsByDay',
    query: `SELECT DATE_FORMAT(@timestamp, 'yyyy-MM-dd') AS day, COUNT(*) AS total
            FROM v11-alert-*
            GROUP BY day
            ORDER BY day DESC;`
  },
  {
    labelKey: 'codeEditor.suggestions.filteringByMatch',
    query: `SELECT severityLabel
            FROM v11-alert-*
            WHERE MATCH(severityLabel, 'Low');`
  },
  {
    labelKey: 'codeEditor.suggestions.usingSubqueries',
    query: `SELECT action, total
            FROM (
              SELECT lastEvent.action AS action, COUNT(*) AS total
              FROM v11-alert-*
              WHERE @timestamp BETWEEN DATE_SUB(NOW(), INTERVAL 30 DAY) AND NOW()
              GROUP BY action
            ) AS sub
            WHERE total > 50
            ORDER BY total DESC;`
  }
];
