# Stellar Pay QR

A simple tool that generates QR codes for payments on the Stellar blockchain.

## Features

* Generate QR codes for Stellar payments
* Supports XLM payments
* Simple API for developers
* Useful for merchants and payment integrations

## Installation

Clone the repository:

git clone https://github.com/stellar-dev-suite/stellar-pay-qr.git

Install dependencies:

npm install

Start the server:

npm start

The server will run on:

http://localhost:3000

## Usage

Generate a QR code for a Stellar payment using this endpoint:

/qr?address=STELLAR_ADDRESS&amount=AMOUNT

Example:

http://localhost:3000/qr?address=GCFBUID3GGAWXBY5L5M4POO54HZFUD4KR55I62SL4AMKAMPQUUELONBW&amount=5

This will generate a QR code that represents a Stellar payment request.

## Example Use Case

Merchants can generate QR codes so customers can scan and send XLM directly from their Stellar wallets.

## Built With

* Node.js
* Express
* QRCode library
