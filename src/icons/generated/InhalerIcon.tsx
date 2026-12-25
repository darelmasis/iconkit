import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InhalerIconLight as InhalerIconLightClassic, InhalerIconRegular as InhalerIconRegularClassic, InhalerIconSolid as InhalerIconSolidClassic, InhalerIconThin as InhalerIconThinClassic } from "../static/classic/i.js";
import { InhalerIconDefault as InhalerIconDefaultDuotone, InhalerIconLight as InhalerIconLightDuotone, InhalerIconRegular as InhalerIconRegularDuotone, InhalerIconThin as InhalerIconThinDuotone } from "../static/duotone/i.js";
import { InhalerIconLight as InhalerIconLightSharp, InhalerIconRegular as InhalerIconRegularSharp, InhalerIconSolid as InhalerIconSolidSharp, InhalerIconThin as InhalerIconThinSharp } from "../static/sharp/i.js";
import { InhalerIconLight as InhalerIconLightSharpDuotone, InhalerIconRegular as InhalerIconRegularSharpDuotone, InhalerIconSolid as InhalerIconSolidSharpDuotone, InhalerIconThin as InhalerIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InhalerIconLightClassic,
    "regular": InhalerIconRegularClassic,
    "solid": InhalerIconSolidClassic,
    "thin": InhalerIconThinClassic,
  },
  "duotone": {
    "default": InhalerIconDefaultDuotone,
    "light": InhalerIconLightDuotone,
    "regular": InhalerIconRegularDuotone,
    "thin": InhalerIconThinDuotone,
  },
  "sharp": {
    "light": InhalerIconLightSharp,
    "regular": InhalerIconRegularSharp,
    "solid": InhalerIconSolidSharp,
    "thin": InhalerIconThinSharp,
  },
  "sharp-duotone": {
    "light": InhalerIconLightSharpDuotone,
    "regular": InhalerIconRegularSharpDuotone,
    "solid": InhalerIconSolidSharpDuotone,
    "thin": InhalerIconThinSharpDuotone,
  },
};

export const InhalerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
