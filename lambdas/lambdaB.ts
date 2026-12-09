import { SQSHandler } from "aws-lambda";

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const failure = JSON.parse(record.body);        //Parse SQS Message
    for (const snsRecord of failure.requestPayload.Records) {
      const message = JSON.parse(snsRecord.Sns.Message);    // Parse SNS Message
      console.log("Rejected event: ", JSON.stringify(message));
      console.log("Attributes: ", JSON.stringify(snsRecord.Sns.MessageAttributes));
    }
    console.log("Error: ", failure.responsePayload?.errorMessage);
  }
};