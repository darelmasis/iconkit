import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DnaIconLight as DnaIconLightClassic, DnaIconRegular as DnaIconRegularClassic, DnaIconSolid as DnaIconSolidClassic, DnaIconThin as DnaIconThinClassic } from "../static/classic/d.js";
import { DnaIconDefault as DnaIconDefaultDuotone, DnaIconLight as DnaIconLightDuotone, DnaIconRegular as DnaIconRegularDuotone, DnaIconThin as DnaIconThinDuotone } from "../static/duotone/d.js";
import { DnaIconLight as DnaIconLightSharp, DnaIconRegular as DnaIconRegularSharp, DnaIconSolid as DnaIconSolidSharp, DnaIconThin as DnaIconThinSharp } from "../static/sharp/d.js";
import { DnaIconLight as DnaIconLightSharpDuotone, DnaIconRegular as DnaIconRegularSharpDuotone, DnaIconSolid as DnaIconSolidSharpDuotone, DnaIconThin as DnaIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DnaIconLightClassic,
    "regular": DnaIconRegularClassic,
    "solid": DnaIconSolidClassic,
    "thin": DnaIconThinClassic,
  },
  "duotone": {
    "default": DnaIconDefaultDuotone,
    "light": DnaIconLightDuotone,
    "regular": DnaIconRegularDuotone,
    "thin": DnaIconThinDuotone,
  },
  "sharp": {
    "light": DnaIconLightSharp,
    "regular": DnaIconRegularSharp,
    "solid": DnaIconSolidSharp,
    "thin": DnaIconThinSharp,
  },
  "sharp-duotone": {
    "light": DnaIconLightSharpDuotone,
    "regular": DnaIconRegularSharpDuotone,
    "solid": DnaIconSolidSharpDuotone,
    "thin": DnaIconThinSharpDuotone,
  },
};

export const DnaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
