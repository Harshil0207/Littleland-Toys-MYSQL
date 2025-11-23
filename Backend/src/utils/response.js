export class SuccessResponse {
  constructor(message, data = {}) {
    this.success = true;
    this.message = message;
    this.data = data;
  }

  send(res) {
    return res.status(200).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }
}
