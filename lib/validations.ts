import { z } from 'zod'

export const responseSchema = z.object({
  situationProfessionnelle: z.enum(
    ['SALARIE', 'CADRE_MANAGER', 'DIRIGEANT', 'CONSULTANT', 'AUTRE'],
    { required_error: 'Veuillez sélectionner votre situation professionnelle' }
  ),
  trancheAge: z.enum(
    ['AGE_18_25', 'AGE_26_35', 'AGE_36_45', 'AGE_46_55', 'AGE_55_PLUS'],
    { required_error: "Veuillez sélectionner votre tranche d'âge" }
  ),
  niveauStress: z.number().int().min(1).max(10),
  etatsRessentis: z.array(z.string()).min(1, 'Sélectionnez au moins un état'),
  consommationTisanes: z.enum(
    ['OUI_REGULIEREMENT', 'PARFOIS', 'RAREMENT', 'JAMAIS'],
    { required_error: 'Veuillez répondre à cette question' }
  ),
  preferencesThe: z.array(z.string()).min(1, 'Sélectionnez au moins un thé'),
  profilSaveur: z.array(z.string()).min(1, 'Sélectionnez au moins un profil'),
  odeurAttractive: z.enum(
    ['LAVANDE_BERGAMOTE', 'SANTAL_VETIVER', 'CITRUS_MENTHE', 'CANNELLE_VANILLE', 'EUCALYPTUS_PIN', 'ROSE_JASMIN'],
    { required_error: 'Veuillez sélectionner une odeur' }
  ),
  intensiteOlfactive: z.number().int().min(1).max(5),
  odeursRepulsives: z.array(z.string()),
  ambianceVisuelle: z.array(z.string()).min(1, 'Sélectionnez au moins une ambiance'),
  typeAccueil: z.enum(
    ['DISCRET', 'GUIDE', 'RITUEL', 'CHALEUREUX'],
    { required_error: "Veuillez sélectionner un type d'accueil" }
  ),
  budgetSession: z.enum(
    ['MOINS_50_MAD', 'MAD_50_80', 'MAD_80_120', 'MAD_120_200', 'MAD_200_PLUS'],
    { required_error: 'Veuillez sélectionner un budget' }
  ),
  formulePreferee: z.enum(
    ['A_LA_SESSION', 'CARNET_10_SESSIONS', 'ABONNEMENT_MENSUEL', 'CORPORATE'],
    { required_error: 'Veuillez sélectionner une formule' }
  ),
  attentePrincipale: z.string().min(1, 'Ce champ est requis'),
})

export type ResponseFormData = z.infer<typeof responseSchema>
