export class UserUseCase {
    constructor(repository) {
        this.repository = repository;
    }

    async registerUser(data) {
        // Aquí podrías validar si el email ya existe antes de crear
        return await this.repository.create(data);
    }

    async changeLanguage(userId, newLanguage) {
        return await this.repository.updateLanguage(userId, newLanguage);
    }
}