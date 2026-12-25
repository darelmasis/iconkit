import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MosquitoNetIconLight as MosquitoNetIconLightClassic, MosquitoNetIconRegular as MosquitoNetIconRegularClassic, MosquitoNetIconSolid as MosquitoNetIconSolidClassic, MosquitoNetIconThin as MosquitoNetIconThinClassic } from "../static/classic/m.js";
import { MosquitoNetIconDefault as MosquitoNetIconDefaultDuotone, MosquitoNetIconLight as MosquitoNetIconLightDuotone, MosquitoNetIconRegular as MosquitoNetIconRegularDuotone, MosquitoNetIconThin as MosquitoNetIconThinDuotone } from "../static/duotone/m.js";
import { MosquitoNetIconLight as MosquitoNetIconLightSharp, MosquitoNetIconRegular as MosquitoNetIconRegularSharp, MosquitoNetIconSolid as MosquitoNetIconSolidSharp, MosquitoNetIconThin as MosquitoNetIconThinSharp } from "../static/sharp/m.js";
import { MosquitoNetIconLight as MosquitoNetIconLightSharpDuotone, MosquitoNetIconRegular as MosquitoNetIconRegularSharpDuotone, MosquitoNetIconSolid as MosquitoNetIconSolidSharpDuotone, MosquitoNetIconThin as MosquitoNetIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MosquitoNetIconLightClassic,
    "regular": MosquitoNetIconRegularClassic,
    "solid": MosquitoNetIconSolidClassic,
    "thin": MosquitoNetIconThinClassic,
  },
  "duotone": {
    "default": MosquitoNetIconDefaultDuotone,
    "light": MosquitoNetIconLightDuotone,
    "regular": MosquitoNetIconRegularDuotone,
    "thin": MosquitoNetIconThinDuotone,
  },
  "sharp": {
    "light": MosquitoNetIconLightSharp,
    "regular": MosquitoNetIconRegularSharp,
    "solid": MosquitoNetIconSolidSharp,
    "thin": MosquitoNetIconThinSharp,
  },
  "sharp-duotone": {
    "light": MosquitoNetIconLightSharpDuotone,
    "regular": MosquitoNetIconRegularSharpDuotone,
    "solid": MosquitoNetIconSolidSharpDuotone,
    "thin": MosquitoNetIconThinSharpDuotone,
  },
};

export const MosquitoNetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
