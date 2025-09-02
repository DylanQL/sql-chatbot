import React, { useState } from 'react';
import styled from 'styled-components';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import sql from 'react-syntax-highlighter/dist/esm/languages/hljs/sql';
import { docco } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { QueryInfo } from './ChatBot';

SyntaxHighlighter.registerLanguage('sql', sql);

interface SqlQueryInfoProps {
  queries: QueryInfo[];
}

const QueryContainer = styled.div`
  margin-left: 46px;
  margin-bottom: 15px;
  max-width: 70%;
`;

const QueryToggleButton = styled.button`
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  margin-bottom: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #555;
  
  &:hover {
    background-color: #e0e0e0;
  }
`;

const QueryDetailContainer = styled.div`
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid #e0e0e0;
`;

const QueryLabel = styled.div`
  font-weight: bold;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const QueryStatus = styled.span<{ hasError: boolean }>`
  background-color: ${props => props.hasError ? '#ffebee' : '#e8f5e9'};
  color: ${props => props.hasError ? '#c62828' : '#2e7d32'};
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const QueryReasoning = styled.div`
  background-color: #fff;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 10px;
  border: 1px solid #e0e0e0;
  font-style: italic;
  color: #666;
`;

const QueryError = styled.div`
  background-color: #ffebee;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 10px;
  border: 1px solid #ffcdd2;
  color: #c62828;
`;

const QueryResultInfo = styled.div`
  font-size: 14px;
  color: #555;
  margin-top: 10px;
`;

export const SqlQueryInfo: React.FC<SqlQueryInfoProps> = ({ queries }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <QueryContainer>
      <QueryToggleButton onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? '▼' : '▶'} Mostrar {queries.length} {queries.length === 1 ? 'consulta SQL' : 'consultas SQL'}
      </QueryToggleButton>
      
      {isExpanded && (
        <div>
          {queries.map((query, index) => (
            <QueryDetailContainer key={index}>
              <QueryLabel>
                Consulta #{index + 1}
                <QueryStatus hasError={query.hasError}>
                  {query.hasError ? 'Error' : 'Éxito'}
                </QueryStatus>
              </QueryLabel>
              
              <QueryReasoning>
                <strong>Razonamiento:</strong> {query.reasoning}
              </QueryReasoning>
              
              <SyntaxHighlighter language="sql" style={docco}>
                {query.sql}
              </SyntaxHighlighter>
              
              {query.hasError ? (
                <QueryError>
                  <strong>Error:</strong> {query.error}
                </QueryError>
              ) : (
                <QueryResultInfo>
                  <strong>Resultados:</strong> {query.resultCount} {query.resultCount === 1 ? 'fila' : 'filas'} devuelta{query.resultCount !== 1 ? 's' : ''}
                </QueryResultInfo>
              )}
            </QueryDetailContainer>
          ))}
        </div>
      )}
    </QueryContainer>
  );
};
