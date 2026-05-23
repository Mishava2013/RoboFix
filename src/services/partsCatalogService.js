import { isPartCompatibleWithRobot, toSuggestionPartTypes } from '../lib/partCompatibility.js';

async function withSuppliers(parts, supplierRepository) {
  const enriched = [];
  for (const part of parts) {
    const suppliers = await supplierRepository.listApprovedForPart(part.id);
    enriched.push({ ...part, suppliers });
  }
  return enriched;
}

export function createPartsCatalogService({ partsRepository, supplierRepository }) {
  return {
    async listApprovedParts() {
      const parts = await partsRepository.listApprovedActiveParts();
      return withSuppliers(parts, supplierRepository);
    },

    async getPart(partId) {
      const part = await partsRepository.getById(partId);
      if (!part || !part.active || !part.approved) {
        return null;
      }

      const suppliers = await supplierRepository.listApprovedForPart(partId);
      return { ...part, suppliers };
    },

    async findPartsForSuggestion(scanIssueOrPartSuggestion) {
      const partTypes = toSuggestionPartTypes(scanIssueOrPartSuggestion);
      const parts = await partsRepository.listApprovedActiveParts();
      const matches = parts.filter((part) => partTypes.includes(part.part_type));
      return withSuppliers(matches, supplierRepository);
    },

    async getCompatibleParts(robot) {
      const parts = await partsRepository.listApprovedActiveParts();
      const compatible = parts.filter((part) => isPartCompatibleWithRobot(part, robot));
      return withSuppliers(compatible, supplierRepository);
    }
  };
}
