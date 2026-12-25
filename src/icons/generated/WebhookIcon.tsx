import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WebhookIconLight as WebhookIconLightClassic, WebhookIconRegular as WebhookIconRegularClassic, WebhookIconSolid as WebhookIconSolidClassic, WebhookIconThin as WebhookIconThinClassic } from "../static/classic/w.js";
import { WebhookIconDefault as WebhookIconDefaultDuotone, WebhookIconLight as WebhookIconLightDuotone, WebhookIconRegular as WebhookIconRegularDuotone, WebhookIconThin as WebhookIconThinDuotone } from "../static/duotone/w.js";
import { WebhookIconLight as WebhookIconLightSharp, WebhookIconRegular as WebhookIconRegularSharp, WebhookIconSolid as WebhookIconSolidSharp, WebhookIconThin as WebhookIconThinSharp } from "../static/sharp/w.js";
import { WebhookIconLight as WebhookIconLightSharpDuotone, WebhookIconRegular as WebhookIconRegularSharpDuotone, WebhookIconSolid as WebhookIconSolidSharpDuotone, WebhookIconThin as WebhookIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WebhookIconLightClassic,
    "regular": WebhookIconRegularClassic,
    "solid": WebhookIconSolidClassic,
    "thin": WebhookIconThinClassic,
  },
  "duotone": {
    "default": WebhookIconDefaultDuotone,
    "light": WebhookIconLightDuotone,
    "regular": WebhookIconRegularDuotone,
    "thin": WebhookIconThinDuotone,
  },
  "sharp": {
    "light": WebhookIconLightSharp,
    "regular": WebhookIconRegularSharp,
    "solid": WebhookIconSolidSharp,
    "thin": WebhookIconThinSharp,
  },
  "sharp-duotone": {
    "light": WebhookIconLightSharpDuotone,
    "regular": WebhookIconRegularSharpDuotone,
    "solid": WebhookIconSolidSharpDuotone,
    "thin": WebhookIconThinSharpDuotone,
  },
};

export const WebhookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
