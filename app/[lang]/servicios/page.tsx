import { notFound } from "next/navigation";
import {
  Anchor,
  FileCheck,
  CheckCircle,
  TrendingUp,
  Truck,
  Settings,
  Package,
  Search,
  Thermometer,
} from "lucide-react";
import type { Metadata } from "next";
import { getDictionary, isValidLang, type Lang } from "@/lib/i18n";
import { describir, pageMeta, SITE_NAME } from "@/lib/seo";

const serviceIcons = [
  Anchor,
  FileCheck,
  CheckCircle,
  TrendingUp,
  Truck,
  Settings,
  Package,
  Search,
  Thermometer,
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const t = await getDictionary(lang);
  return pageMeta({
    lang,
    path: "/servicios",
    title: `${t.services.title} | ${SITE_NAME}`,
    description: describir(lang, [t.services.subtitle, t.services.items.map((s) => s.name)]),
  });
}

export default async function ServiciosPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const t = await getDictionary(lang as Lang);

  return (
    <div>
      <section className="bg-navy-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3">{t.services.title}</h1>
          <p className="text-slate-300 max-w-xl">{t.services.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.items.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <div
                  key={service.name}
                  className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-navy-900 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gold-light" />
                  </div>
                  <h3 className="font-bold text-navy-900 mb-2">{service.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy-900 mb-4">
            {lang === "es" ? "Servicio integral de exportación" : lang === "pt" ? "Serviço completo de exportação" : lang === "zh" ? "全程出口服务" : lang === "ar" ? "خدمة تصدير متكاملة" : lang === "fr" ? "Service d'exportation complet" : lang === "nl" ? "Volledig exportpakket" : lang === "it" ? "Servizio di esportazione completo" : lang === "ru" ? "Полный экспортный сервис" : lang === "ja" ? "総合輸出サービス" : lang === "pl" ? "Kompleksowa usługa eksportowa" : "Full export service"}
          </h2>
          <p className="text-slate-500 leading-relaxed">
            {lang === "es" ? "Cada servicio puede contratarse de forma independiente o como parte de un paquete completo. Adaptamos nuestra operación a las necesidades de cada cliente y mercado." : lang === "pt" ? "Cada serviço pode ser contratado de forma independente ou como parte de um pacote completo. Adaptamos nossa operação às necessidades de cada cliente e mercado." : lang === "zh" ? "每项服务可单独订购，也可作为完整套餐的一部分。我们根据每位客户和市场的需求调整我们的运营方式。" : lang === "ar" ? "يمكن الاستعانة بكل خدمة بشكل مستقل أو ضمن حزمة متكاملة. نكيّف عملياتنا وفقاً لاحتياجات كل عميل وسوق." : lang === "fr" ? "Chaque service peut être contracté indépendamment ou dans le cadre d'un forfait complet. Nous adaptons notre opération aux besoins de chaque client et marché." : lang === "nl" ? "Elke dienst kan onafhankelijk of als onderdeel van een volledig pakket worden afgenomen. Wij passen onze werkwijze aan op de behoeften van elke klant en markt." : lang === "it" ? "Ogni servizio può essere contrattato singolarmente o come parte di un pacchetto completo. Adattiamo la nostra operatività alle esigenze di ogni cliente e mercato." : lang === "ru" ? "Каждую услугу можно заказать отдельно или в составе комплексного пакета. Мы адаптируем работу под потребности каждого клиента и рынка." : lang === "ja" ? "各サービスは単独で、または完全なパッケージの一部として契約可能です。各クライアントおよび市場のニーズに合わせて業務を調整します。" : lang === "pl" ? "Każdą usługę można zamówić osobno lub w ramach kompleksowego pakietu. Dostosowujemy nasze działania do potrzeb każdego klienta i rynku." : "Each service can be contracted independently or as part of a complete package. We adapt our operation to the needs of each client and market."}
          </p>
        </div>
      </section>
    </div>
  );
}
