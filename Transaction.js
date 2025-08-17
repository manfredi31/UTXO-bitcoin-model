class Transaction {
    constructor(inputUTXOs, outputUTXOs) {
        this.inputs = inputUTXOs;
        this.outputs = outputUTXOs;
    }

    execute() {
        let totalInputAmount = 0
        let totalOutputAmount = 0
        this.inputs.forEach((inputUTXO) => {
            if (inputUTXO.spent === true) {
                throw new Error('Input UTXO has already been spent');
            }
            totalInputAmount += inputUTXO.amount})
        this.outputs.forEach((outputUTXO) => {
            totalOutputAmount += outputUTXO.amount
        })
        if (totalInputAmount < totalOutputAmount) {
            throw new Error('total value of the inputs is less than total value of the outputs');

        }
        this.inputs.forEach((inputUTXO) => {
            inputUTXO.spent = true
        })
        this.fee = totalInputAmount - totalOutputAmount
        }
    }


module.exports = Transaction;