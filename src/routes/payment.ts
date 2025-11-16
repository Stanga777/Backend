import { Router } from 'express';
import { Preference } from 'mercadopago';
import { client } from '../config/mercadopago';

const router = Router();
const preference = new Preference(client);

// Crear preferencia de pago
router.post('/create-preference', async (req, res) => {
  try {
    const { prescriptionId, price, title } = req.body;

    const body = {
      items: [
        {
          id: prescriptionId,
          title: title || 'Medicamento recetado',
          quantity: 1,
          unit_price: Number(price),
          currency_id: 'ARS'
        }
      ],
      external_reference: prescriptionId,
      notification_url: `${process.env.BACKEND_URL}/api/payment/webhook/mercadopago`
    };

    const response = await preference.create({ body });

    res.json({
      id: response.id,
      init_point: response.init_point,
      sandbox_init_point: response.sandbox_init_point
    });

  } catch (error) {
    console.error('Error al crear preferencia:', error);
    res.status(500).json({ error: 'Error al crear preferencia de pago' });
  }
});

// Webhook de Mercado Pago
router.post('/webhook', async (req, res) => {
  try {
    console.log('Webhook recibido:', req.body);

    res.status(200).send('OK');
  } catch (error) {
    console.error('Error en webhook:', error);
    res.status(500).send('ERROR');
  }
});

export default router;