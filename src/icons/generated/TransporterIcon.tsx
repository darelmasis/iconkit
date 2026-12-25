import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TransporterIconLight as TransporterIconLightClassic, TransporterIconRegular as TransporterIconRegularClassic, TransporterIconSolid as TransporterIconSolidClassic, TransporterIconThin as TransporterIconThinClassic } from "../static/classic/t.js";
import { TransporterIconDefault as TransporterIconDefaultDuotone, TransporterIconLight as TransporterIconLightDuotone, TransporterIconRegular as TransporterIconRegularDuotone, TransporterIconThin as TransporterIconThinDuotone } from "../static/duotone/t.js";
import { TransporterIconLight as TransporterIconLightSharp, TransporterIconRegular as TransporterIconRegularSharp, TransporterIconSolid as TransporterIconSolidSharp, TransporterIconThin as TransporterIconThinSharp } from "../static/sharp/t.js";
import { TransporterIconLight as TransporterIconLightSharpDuotone, TransporterIconRegular as TransporterIconRegularSharpDuotone, TransporterIconSolid as TransporterIconSolidSharpDuotone, TransporterIconThin as TransporterIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TransporterIconLightClassic,
    "regular": TransporterIconRegularClassic,
    "solid": TransporterIconSolidClassic,
    "thin": TransporterIconThinClassic,
  },
  "duotone": {
    "default": TransporterIconDefaultDuotone,
    "light": TransporterIconLightDuotone,
    "regular": TransporterIconRegularDuotone,
    "thin": TransporterIconThinDuotone,
  },
  "sharp": {
    "light": TransporterIconLightSharp,
    "regular": TransporterIconRegularSharp,
    "solid": TransporterIconSolidSharp,
    "thin": TransporterIconThinSharp,
  },
  "sharp-duotone": {
    "light": TransporterIconLightSharpDuotone,
    "regular": TransporterIconRegularSharpDuotone,
    "solid": TransporterIconSolidSharpDuotone,
    "thin": TransporterIconThinSharpDuotone,
  },
};

export const TransporterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
