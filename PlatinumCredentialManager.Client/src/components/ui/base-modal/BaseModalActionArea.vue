<template>
    <!-- for inputs -->
    <div class="modal-body" v-for="input in inputs" :key="input.key">
        <label :for="input.key">{{ input.label }}</label>
        <input
            v-if="inputs.length > 0 && inputs[0].type !== 'file' && input.type !== 'select'"
            :type="input.type"
            :id="input.key"
            :required="input.required"
            v-model.trim="data[input.key]"
        />
        <select v-else-if="input.type === 'select'" :id="input.key" name="input.key" @change="selectedCategory"> 
            <option :value="option.id" v-for="option in input.options" :key="option.id" :selected="option.selected">
            {{ option.label }}
            </option>
        </select>
        <input
            v-else
            :type="input.type"
            :id="input.key"
            accept=".csv"
            :required="input.required"
            @change="(e) => handleFileImport(e)"            
        />
        <!-- display errors for each input if possible, filter out based on input.key -->
        <div
            v-if="validationRuleViolations != undefined && JSON.stringify(validationRuleViolations) !== JSON.stringify({}) && input.key in validationRuleViolations"
        >
            <ul>
                <li v-for="errorMessage in findCorrespondingErrors(input.key)">
                    {{ errorMessage }}
                </li>
            </ul>
        </div>
    </div>

    <div class="modal-error">
        <slot name="modal-error-message"></slot>
    </div>

    <div class="modal-csv-error-display">
        <slot name="modal-csv-error-count"></slot>
    </div>

    <div class="modal-footer">
    <button
        type="submit"
        :disabled="disableButton"
    >
        OK
    </button>
    <button
        type="button" 
        @click="() => {
        emit('close')
    }">Cancel</button>
    </div>
</template>

<script setup lang="ts">
import type { Input } from "@/types/formType.js";

const emit = defineEmits(["ok", "close"]);

const { inputs, validationRuleViolations } = defineProps<{
    inputs: Input[],
    validationRuleViolations: Partial<Record<string, string[]>>
}>();

const errorMessage = defineModel<string>('errorMessage');
const disableButton = defineModel<boolean>('disableButton');
const file = defineModel<File | null>('file');
const data = defineModel<Record<string, unknown>>('data', { required: true });

function findCorrespondingErrors(errorKey: string){
    return validationRuleViolations[errorKey] ?? []
}

function selectedCategory(e: Event){
  data.value["categoryId"] = Number((e.target as HTMLInputElement).value);
}

// https://vueschool.io/articles/vuejs-tutorials/build-a-file-upload-component-in-vue-js-with-the-composition-api/
function handleFileImport(e: Event){
  errorMessage.value = "";

    // e.target is cast as EventTarget | null
  const inputFile = (e.target as HTMLInputElement).files?.[0];

  if (inputFile == undefined){
    return;
  }

  const sizeInMB = inputFile.size / (1024 * 1024);
  if (sizeInMB > 5){
    errorMessage.value = `Attepmpted file upload: "${inputFile.name}" exceeds the 5MB limit. Please shorten your file.`
    disableButton.value = true;
    file.value = null;
    return;
  }

  disableButton.value = false;
  file.value = inputFile;
}

</script>