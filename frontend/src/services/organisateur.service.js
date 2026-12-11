import LocalSource from "@/services/localsource.service.js"

async function getOrganisateurs() {
    return {error: 0, data: LocalSource.getAllOrganisateurs()};
}

export default { getOrganisateurs }
