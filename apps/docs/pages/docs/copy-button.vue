<script setup lang="ts">
import api from '~/content/api/copy-button'
import CopyButtonBasic from '~/examples/copy-button/Basic.vue'
import copyButtonBasicSource from '~/examples/copy-button/Basic.vue?raw'
import CopyButtonFeedback from '~/examples/copy-button/Feedback.vue'
import copyButtonFeedbackSource from '~/examples/copy-button/Feedback.vue?raw'
import CopyButtonGroups from '~/examples/copy-button/Groups.vue'
import copyButtonGroupsSource from '~/examples/copy-button/Groups.vue?raw'

definePageMeta({ layout: 'docs' })

const { t } = useI18n()
useDocsHead('copyButton')
</script>

<template>
  <h1>{{ t('copyButton.title') }}</h1>
  <DocsProse class="vd-lead" keypath="copyButton.lead" />

  <h2 id="usage">{{ t('common.usage') }}</h2>
  <DocsExample :source="copyButtonBasicSource">
    <CopyButtonBasic />
  </DocsExample>

  <h2 id="examples">{{ t('common.examples') }}</h2>

  <h3 id="feedback">{{ t('copyButton.examples.feedback.title') }}</h3>
  <DocsProse keypath="copyButton.examples.feedback.text" />
  <DocsExample :source="copyButtonFeedbackSource">
    <CopyButtonFeedback />
  </DocsExample>

  <h3 id="groups">{{ t('copyButton.examples.groups.title') }}</h3>
  <DocsProse keypath="copyButton.examples.groups.text" />
  <DocsExample :source="copyButtonGroupsSource">
    <CopyButtonGroups />
  </DocsExample>

  <DocsApi page="copy-button" :api="api" />
</template>
