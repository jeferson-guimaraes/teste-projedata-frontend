# Plano de Correção de Inconsistências entre Frontend e Backend DTOs

## Objetivo
Ajustar os types/interfaces do frontend para corresponderem exatamente aos DTOs do backend, garantindo consistência e type safety.

## Inconsistências Identificadas

### 1. Production.ts
- **Problema**: Frontend usa `id`/`name`, backend usa `productId`/`productName`
- **Arquivo**: `src/types/Production.ts`
- **Impacto**: `src/pages/production/index.tsx:36,38`

### 2. ProductRawMaterial.ts
- **Problema**: Nome `LinkRawMaterialRequest` não segue padrão DTO
- **Arquivo**: `src/types/ProductRawMaterial.ts`
- **Impacto**: `src/api/product.service.ts:2,35`

### 3. RawMaterial.ts
- **Problema**: Mistura response com request, falta type específico para criação
- **Arquivo**: `src/types/RawMaterial.ts`
- **Impacto**: `src/api/rawMaterial.service.ts:8-11`

### 4. Types Faltantes
- **Problema**: `ApiErrorDTO` e `UpdateProductRawMaterialQuantityRequestDTO` não existem
- **Impacto**: Tratamento de erros genérico, falta type para atualização

## Plano de Execução

### Fase 1: Ajustar Types Existentes

#### 1.1 Corrigir Production.ts
```typescript
// ANTES
export interface Production {
    id: number;
    name: string;
    quantityProduced: number;
    totalValue: number;
}

// DEPOIS
export interface ProductionResultDTO {
    productId: number;
    productName: string;
    quantityProduced: number;
    totalValue: number;
}
```

#### 1.2 Corrigir ProductRawMaterial.ts
```typescript
// ANTES
export interface LinkRawMaterialRequest {
  rawMaterialId: number;
  quantity: number;
}

// DEPOIS
export interface ProductRawMaterialRequestDTO {
  rawMaterialId: number;
  quantity: number;
}

// ADICIONAR
export interface UpdateProductRawMaterialQuantityRequestDTO {
  quantity: number;
}
```

#### 1.3 Separar RawMaterial.ts
```typescript
// MANTER (response)
export interface RawMaterial {
    id: number;
    name: string;
    stockQuantity: number;
}

// ADICIONAR (request)
export interface RawMaterialRequestDTO {
    name: string;
    stockQuantity: number;
}
```

#### 1.4 Adicionar ApiErrorDTO
```typescript
// NOVO ARQUIVO: src/types/ApiError.ts
export interface ApiErrorDTO {
    message: string;
}
```

### Fase 2: Atualizar Services

#### 2.1 product.service.ts
- Importar `ProductRawMaterialRequestDTO`
- Atualizar tipo do parâmetro `addRawMaterialToProduct`

#### 2.2 rawMaterial.service.ts
- Importar `RawMaterialRequestDTO`
- Usar type ao invés de objeto inline

#### 2.3 api.ts
- Importar `ApiErrorDTO`
- Melhorar tratamento de erros

#### 2.4 suggestion.service.ts
- Importar `ProductionResultDTO` renomeado

### Fase 3: Atualizar Componentes

#### 3.1 production/index.tsx
- Atualizar referências: `suggestion.id` → `suggestion.productId`
- Atualizar referências: `suggestion.name` → `suggestion.productName`

## Arquivos a Serem Modificados

1. `src/types/Production.ts`
2. `src/types/ProductRawMaterial.ts`
3. `src/types/RawMaterial.ts`
4. `src/types/ApiError.ts` (novo)
5. `src/api/product.service.ts`
6. `src/api/rawMaterial.service.ts`
7. `src/api/api.ts`
8. `src/api/suggestion.service.ts`
9. `src/pages/production/index.tsx`

## Impacto da Mudança

### Benefícios
- ✅ Padronização com backend
- ✅ Melhor type safety
- ✅ Clareza no código
- ✅ Consistência de nomenclatura

### Riscos
- ⚠️ Quebra de compatibilidade em componentes que usam Production
- ⚠️ Necessidade de atualizar múltiplos arquivos

## Verificação Final

1. Compilação TypeScript sem erros
2. Funcionalidade mantida
3. Consistência com backend DTOs

## Comandos para Validação

```bash
npm run typecheck
npm run build
```

## Status
[ ] Executar plano
[ ] Validar mudanças
[ ] Testar funcionalidade