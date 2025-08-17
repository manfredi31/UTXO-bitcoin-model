class Transaction {
    constructor(inputUTXOs, outputUTXOs) {
        this.inputs = inputUTXOs;
        this.outputs = outputUTXOs;
    }

    execute() {
        this.inputs.forEach((inputUTXO) => {
            if (inputUTXO.spent === true) {
                throw new Error('Input UTXO has already been spent');
            }
        });
    }
}

module.exports = Transaction;