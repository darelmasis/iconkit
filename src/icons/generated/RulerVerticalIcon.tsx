import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RulerVerticalIconLight as RulerVerticalIconLightClassic, RulerVerticalIconRegular as RulerVerticalIconRegularClassic, RulerVerticalIconSolid as RulerVerticalIconSolidClassic, RulerVerticalIconThin as RulerVerticalIconThinClassic } from "../static/classic/r.js";
import { RulerVerticalIconDefault as RulerVerticalIconDefaultDuotone, RulerVerticalIconLight as RulerVerticalIconLightDuotone, RulerVerticalIconRegular as RulerVerticalIconRegularDuotone, RulerVerticalIconThin as RulerVerticalIconThinDuotone } from "../static/duotone/r.js";
import { RulerVerticalIconLight as RulerVerticalIconLightSharp, RulerVerticalIconRegular as RulerVerticalIconRegularSharp, RulerVerticalIconSolid as RulerVerticalIconSolidSharp, RulerVerticalIconThin as RulerVerticalIconThinSharp } from "../static/sharp/r.js";
import { RulerVerticalIconLight as RulerVerticalIconLightSharpDuotone, RulerVerticalIconRegular as RulerVerticalIconRegularSharpDuotone, RulerVerticalIconSolid as RulerVerticalIconSolidSharpDuotone, RulerVerticalIconThin as RulerVerticalIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RulerVerticalIconLightClassic,
    "regular": RulerVerticalIconRegularClassic,
    "solid": RulerVerticalIconSolidClassic,
    "thin": RulerVerticalIconThinClassic,
  },
  "duotone": {
    "default": RulerVerticalIconDefaultDuotone,
    "light": RulerVerticalIconLightDuotone,
    "regular": RulerVerticalIconRegularDuotone,
    "thin": RulerVerticalIconThinDuotone,
  },
  "sharp": {
    "light": RulerVerticalIconLightSharp,
    "regular": RulerVerticalIconRegularSharp,
    "solid": RulerVerticalIconSolidSharp,
    "thin": RulerVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": RulerVerticalIconLightSharpDuotone,
    "regular": RulerVerticalIconRegularSharpDuotone,
    "solid": RulerVerticalIconSolidSharpDuotone,
    "thin": RulerVerticalIconThinSharpDuotone,
  },
};

export const RulerVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
