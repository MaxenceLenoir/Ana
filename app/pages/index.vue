<template>
  <div>
    <UHeader
      toggle-side="right"
    >
      <template #left>
        <LogoAna class="w-10" />
        Association pour une Nouvelle Autonomie
      </template>

      <template #right>
        <USelect
          v-model="currentLocale"
          :items="locales.map(l => ({ label: l.name, value: l.code }))"
          @update:model-value="setLocale($event)"
        />
        <UColorModeButton />
      </template>
    </UHeader>
    <UContainer>
      <UNavigationMenu
        :items="[
          {
            label: 'Notre histoire',
            to: '#history',
          },
          {
            label: 'Nouvelle Autonomie',
            to: '#new-autonomy'
          },
          {
            label: 'partenariat ALIS',
            to: '#partnership'
          },
          {
            label: 'Événements',
            to: '#events'
          },
          {
            label: 'Devenir membre',
            to: '#membership'
          },
          {
            label: 'Nous Contacter',
            to: '#contact'
          }
        ]"
        orientation="horizontal"
      />
      <section id="history" class="pt-20">
        <h2 class="text-xl mb-2">Notre histoire</h2>
        L'<strong>Association pour une Nouvelle Autonomie – ANA</strong> est née en octobre 2025 de la volonté de sa présidente, <strong>Hanna Giglio Lenoir</strong> et de la mobilisation de ses proches, profondément sensibilisés aux enjeux liés au handicap et à la perte d'autonomie.

Le 24 octobre 2023, à l'âge de 29 ans, Hanna a été victime d'un rare accident vasculaire cérébral du tronc cérébral, entraînant un <em>locked-in syndrome</em> (syndrome d'enfermement). Cette condition détruit les neurones responsables des mouvements volontaires du corps, ne laissant à la personne que le contrôle vertical des yeux, tout en conservant une pleine lucidité. Hanna s'est ainsi retrouvée totalement enfermée dans son corps, mais son esprit est resté vif, déterminé et tourné vers la vie.

Entourée d'un immense amour et d'un soutien constant, elle a puisé sa force dans l'affection de sa famille, de ses amis présents sur plusieurs continents, et dans le dévouement de son compagnon, <strong>Alexis Giglio Lenoir</strong> Elle a également bénéficié du professionnalisme et de la bienveillance du personnel de santé, du tissu associatif et des dispositifs publics français — en particulier dans le nord de la France.

D'origine <strong>brésilienne et italienne</strong> Hanna est avocate formée à Rio de Janeiro. Elle a choisi de s'installer en France pour y reconstruire sa vie auprès de son partenaire. En peu de temps, elle y a trouvé un accueil, un soutien et une solidarité exemplaires, qui ont profondément marqué son parcours.

En <strong>février 2025</strong>, le mariage de Hanna et Alexis est venu sceller cette union et inspirer la création de l<strong>Association pour une Nouvelle Autonomie (ANA)</strong>.
L'objectif de l'ANA est de <strong>soutenir et d'améliorer le bien-être des personnes à mobilité réduite</strong> résidant dans les métropoles de <strong>Lille et de Dunkerque</strong> en leur offrant des solutions concrètes, humaines et solidaires pour favoriser leur autonomie et leur qualité de vie.

Au Brésil, un dicton dit que <em>« la gentillesse engendre la gentillesse »</em>.
L'ANA en est la plus belle illustration : tout le bien qui a été offert à la famille <strong>Giglio Lenoir</strong> devient aujourd'hui un engagement pour transmettre ce bien à d'autres, en agissant chaque jour pour une société plus inclusive, plus humaine et plus libre.
      </section>

      <section id="board" class="pt-20">
        <h2 class="text-xl mb-2">Conseil Administratif</h2>
        <div class="flex flex-wrap justify-around p-4 gap-2">
          <div class="w-5/12">
            <img src="~/assets/images/no-image.jpg" alt="TODO">
            <span>Coco</span>
          </div>
          <div class="w-5/12">
            <img src="~/assets/images/no-image.jpg" alt="TODO">
            <span>Pascal</span>
          </div>
          <div class="w-5/12">
            <img src="~/assets/images/no-image.jpg" alt="TODO">
            <span>Angélique</span>
          </div>
          <div class="w-5/12">
            <img src="~/assets/images/no-image.jpg" alt="TODO">
            <span>Margaux</span>
          </div>
        </div>
      </section>

      <section id="vision" class="pt-20">
        <h2 class="text-xl mb-2"> Vision, missions et valeurs</h2>
       
        <h3 class="text-lg">🕊️À propos de nous</h3> 

L'<strong>Association pour une Nouvelle Autonomie (ANA)</strong> a été fondée par <strong>Hanna Giglio Lenoir</strong> à la suite d'un accident vasculaire cérébral rare qui a bouleversé sa vie. Inspirée par la solidarité et l'entraide reçues en France, elle a voulu créer une structure capable d'apporter à son tour du soutien, des ressources et de l'espoir aux <strong>personnes à mobilité réduite</strong> du nord des métropoles de <strong>Lille</strong> et <strong>Dunkerque</strong>.
L'ANA incarne une conviction simple : chaque vie mérite dignité, autonomie et douceur, quelles que soient les limites du corps.

---

        <h3 class="text-lg">🎯 Mission</h3>

La mission de l'ANA est d'<strong>améliorer la qualité de vie et l'autonomie des personnes en situation de handicap moteur</strong>, en facilitant leur accès à des équipements adaptés, à des services de bien-être et à un accompagnement humain et personnalisé.
L'association œuvre également à <strong>changer le regard de la société sur le handicap</strong>, en valorisant la force, la résilience et l'humanité de celles et ceux qui vivent avec une mobilité réduite.
À travers ces actions, l'ANA souhaite créer un réseau de solidarité et d'innovation au service d'une autonomie réelle et d'une inclusion durable.

        <h3 class="text-lg">🌍 Vision</h3>
Nous rêvons d'une société <strong>inclusive, solidaire et accessible à tous</strong>, où chaque personne – quelles que soient ses capacités physiques – peut vivre pleinement, participer à la vie collective et s'épanouir.
L'ANA aspire à devenir un <strong>modèle de collaboration entre citoyens, institutions et associations</strong>, démontrant que la bienveillance et la coopération peuvent transformer des vies.

        <h3 class="text-lg">💛 Valeurs</h3>
        <li>
          <strong>Humanité</strong> - Placer la personne au cœur de chaque action, avec respect et bienveillance.
        </li>
        <li>
          <strong>Autonomie</strong> - Promouvoir la liberté de choix et la dignité à travers des solutions concrètes.
        </li>
        <li>
          <strong>Solidarité</strong> - Transformer le soutien reçu en un engagement collectif durable.
        </li>
        <li>
          <strong>Transparence</strong> - Agir avec intégrité et responsabilité envers les bénéficiaires et les partenaires.
        </li>
        <li>
          <strong>Espoir</strong> - Croire en la capacité de chacun à reconstruire, à créer et à inspirer.
        </li>
      </section>

      <section id="new-autonomy" class="pt-20">
        <h2 class="text-xl">Nouvelle Autonomie</h2>

        “Thomas Wojtkowski est un véritable génie de la créativité et après l'accident vasculaire de notre présidente, le génie est sorti de sa lampe pour plonger dans le nouveau monde du handicap. Il suffit de dire qu'à ce jour, il n'y a pas un seul cas où il ait échoué à transformer les souhaits de notre présidente en réalité — et toujours d'une façon encore meilleure que ce qu'elle aurait pu imaginer (et il faut dire, son imagination est débordante !).
Mais Thomas ne se contente pas de réaliser les rêves : il en fabrique d'autres. En travaillant main dans la main avec la personne de mobilité réduite, il cherche à comprendre ses besoins afin de créer, du début à la fin, une solution sur mesure qui renforce et perfectionne la nouvelle autonomie que les pmrs peuvent atteindre.
Concrètement, grâce à une imprimante 3D et à ses talents de bricoleur, il propose la conception et la fabrication — manuelle ou numérique — à l'aide d'un ensemble d'outils flexibles pilotés par ordinateur, capables de réaliser « presque tout », à différentes échelles et dans divers matériaux.
Désireux de mettre ses talents au service d'un plus grand nombre de personnes à mobilité réduite, et ce de manière bénévole, il ne demande qu'une seule chose :
👉 que le demandeur prenne en charge le coût des matières premières utilisées pour son projet.
Et… c'est tout !
Thomas consacre son temps libre à sa famille, mais surtout, sa conjointe et ses deux adorables enfants (qui ajoutent parfois une touche spéciale aux projets de papa), à ses projets personnels, à l'accumulation de savoirs sur ses passions — qui vont de la photographie aux nouvelles applications des filaments d'impression 3D disponibles sur le marché, en passant par la découverte des bois les plus malléables — et maintenant… à vous ! Gratuitement !
Sympa, non ? 😄””

        <div class="flex space-x-8">
          <img src="~/assets/images/no-image.jpg" alt="TODO" class="w-1/2">
          <div class="space-y-2">
            <li>
              Thomas, génie créatif, met son talent au service du monde du handicap.
            </li>
            <li>
              Il conçoit des solutions sur mesure pour améliorer l'autonomie des personnes à mobilité réduite.
            </li>
            <li>
              Grâce à l'impression 3D et à la fabrication numérique, il peut créer presque tout.
            </li>
            <li>
              Il offre bénévolement son savoir-faire ; seul le coût des matériaux est à la charge du demandeur. »
            </li>
          </div>
        </div>

        Voici quelques créations de Thomas
        <div class="flex flex-col items-center space-y-2">
          <img src="~/assets/images/no-image.jpg" alt="TODO" class="w-1/2">
          <img src="~/assets/images/no-image.jpg" alt="TODO" class="w-1/2">
          <img src="~/assets/images/no-image.jpg" alt="TODO" class="w-1/2">
        </div>
      </section>

      <section id="partnership" class="pt-20">
        <h2 class="text-xl">Partenariat Alis</h2>

        <div class="flex space-x-4">
          <img src="~/assets/images/no-image.jpg" alt="TODO" class="w-1/2">
          <div>
            L'Association ANA doit son existence à l'<strong>Association du Locked-In Syndrome - ALIS</strong>, littéralement.
    Depuis le début de la rééducation de sa présidente, Hanna Giglio Lenoir, celle-ci a pu bénéficier d'un <strong>ordinateur à commande oculaire</strong> mis à disposition par l'ALIS. Cet outil lui a permis de <strong>sortir de son isolement</strong>, de <strong>communiquer avec son entourage</strong> et d'<strong>accéder à Internet</strong>, ouvrant ainsi la voie à une nouvelle forme d'autonomie et de lien social.
    Aujourd'hui, <strong>ANA et ALIS unissent leurs forces</strong> : l'ANA se propose de devenir une <strong>antenne régionale de l'ALIS</strong> dans les métropoles <strong>lilloise et dunkerquoise</strong>, afin de <strong>présenter les solutions technologiques</strong> à la fois aux <strong>professionnels de santé</strong> et aux <strong>personnes à mobilité réduite</strong>, quelle qu'en soit la cause.
    L'association met notamment en avant la possibilité d'un <strong>prêt de matériel à long terme</strong>, en attendant que le <strong>financement individuel par la MDPH</strong> devienne une réalité accessible à tous.
    L'ANA s'engage également à <strong>suivre le calendrier d'événements et de projets</strong> établi par l'ALIS, afin de <strong>coordonner les activités locales</strong> destinées aux personnes atteintes du <em>locked-in syndrome</em>.
    Ayant été témoin du travail remarquable mené par l'ALIS, l'<strong>Association ANA</strong> s'engage à <strong>apporter son aide et sa contribution</strong> pour que, ensemble, les deux associations puissent <strong>améliorer la qualité de vie d'un plus grand nombre de personnes</strong>, grâce à un accompagnement <strong>plus personnalisé et adapté aux réalités locales</strong>.</div>
        </div>
      </section>
      
      <section id="events" class="pt-20">
        <h2 class="text-xl">Événements</h2>
      </section>

      <section id="membership" class="pt-20">
        <h2 class="text-xl">Devenir membre</h2>
        <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
          <UFormField label="Email" name="email">
            <UInput v-model="state.email" />
          </UFormField>

          <UButton type="submit">
            Submit
          </UButton>
        </UForm>
      </section>

      <section id="contact" class="pt-20">
        <h2 class="text-xl">Nous contacter</h2>
        
      </section>

    </UContainer>
  </div>
</template>

<script setup lang="ts">
import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = v.object({
  email: v.pipe(v.string(), v.email('Invalid email')),
})

type Schema = v.InferOutput<typeof schema>

const state = reactive({
  email: '',
})

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' })
  console.log(event.data)
}

const { locale, locales, setLocale } = useI18n()

const currentLocale = computed(() => locale.value)

</script>