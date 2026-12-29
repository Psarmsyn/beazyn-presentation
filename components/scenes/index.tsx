"use client";
import type { ComponentType } from "react";
import { OpeningScene } from "./OpeningScene";
import { OpportunityScene } from "./OpportunityScene";
import { InsightScene } from "./InsightScene";
import { AudienceScene } from "./AudienceScene";
import { BigIdeaScene } from "./BigIdeaScene";
import { CampaignWorldScene } from "./CampaignWorldScene";
import { HeroFilmScene } from "./HeroFilmScene";
import { ExecutionsScene } from "./ExecutionsScene";
import { GrowthScene } from "./GrowthScene";
import { ExperientialScene } from "./ExperientialScene";
import { DeploymentScene } from "./DeploymentScene";
import { RolloutScene } from "./RolloutScene";
import { MeasurementScene } from "./MeasurementScene";
import { AgencyScene } from "./AgencyScene";
import { ClosingScene } from "./ClosingScene";
import { CommercialScene, KeyToMoreScene, ProductQuestionsScene } from "./SupportingScenes";
import * as Ax from "./AppendixScenes";
import { EdonPostersScene, MaterialsKitScene, MaterialsSocialScene, NextStepScene, PeopleScene, ThanksScene, SAMPLE_SCENES, SiteRolloutScene, SiteTrackingScene, SystemScene } from "./FollowUpScenes";
import { DeliveryScene, TeamScene } from "./DeliveryScenes";
import { IInvestScene, ProvidusScene, SearchScene } from "./CaseScenes";
import { ChallengeScene, RadioScene, SocialScene } from "./MediaScenes";

/** Scene id (content/deck.ts) → component. */
export const SCENE_COMPONENTS: Record<string, ComponentType> = {
  opening: OpeningScene,
  opportunity: OpportunityScene,
  // Follow-up meeting (03–18)
  system: SystemScene,
  ...SAMPLE_SCENES, // billboard, special, campus, campusflow, kiosk, kioskbuild, edonenter, market, gazebo, danfo, shelter, airport
  people: PeopleScene,
  edonposters: EdonPostersScene,
  social: SocialScene,
  radio: RadioScene,
  challenge: ChallengeScene,
  delivery: DeliveryScene,
  providus: ProvidusScene,
  "i-invest": IInvestScene,
  search: SearchScene,
  team: TeamScene,
  "site-tracking": SiteTrackingScene,
  "site-rollout": SiteRolloutScene,
  "next-step": NextStepScene,
  thanks: ThanksScene,
  "materials-social": MaterialsSocialScene,
  "materials-kit": MaterialsKitScene,
  // First pitch, now supporting (B1–B16)
  insight: InsightScene,
  audience: AudienceScene,
  "big-idea": BigIdeaScene,
  "campaign-world": CampaignWorldScene,
  "hero-film": HeroFilmScene,
  executions: ExecutionsScene,
  growth: GrowthScene,
  experiential: ExperientialScene,
  deployment: DeploymentScene,
  rollout: RolloutScene,
  measurement: MeasurementScene,
  agency: AgencyScene,
  closing: ClosingScene,
  questions: ProductQuestionsScene,
  "key-to-more": KeyToMoreScene,
  commercial: CommercialScene,
  "a-profile": Ax.ProfileAppendix,
  "a-portfolio": Ax.PortfolioAppendix,
  "a-audience": Ax.AudienceAppendix,
  "a-concepts": Ax.ConceptsAppendix,
  "a-radio": Ax.RadioAppendix,
  "a-storyboard": Ax.StoryboardAppendix,
  "a-outdoor": Ax.OutdoorAppendix,
  "a-digital": Ax.DigitalAppendix,
  "a-rollout": Ax.RolloutAppendix,
  "a-measurement": Ax.MeasurementAppendix,
  "a-team": Ax.TeamAppendix,
  "a-sources": Ax.SourcesAppendix,
};
