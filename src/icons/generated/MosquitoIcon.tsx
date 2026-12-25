import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MosquitoIconLight as MosquitoIconLightClassic, MosquitoIconRegular as MosquitoIconRegularClassic, MosquitoIconSolid as MosquitoIconSolidClassic, MosquitoIconThin as MosquitoIconThinClassic } from "../static/classic/m.js";
import { MosquitoIconDefault as MosquitoIconDefaultDuotone, MosquitoIconLight as MosquitoIconLightDuotone, MosquitoIconRegular as MosquitoIconRegularDuotone, MosquitoIconThin as MosquitoIconThinDuotone } from "../static/duotone/m.js";
import { MosquitoIconLight as MosquitoIconLightSharp, MosquitoIconRegular as MosquitoIconRegularSharp, MosquitoIconSolid as MosquitoIconSolidSharp, MosquitoIconThin as MosquitoIconThinSharp } from "../static/sharp/m.js";
import { MosquitoIconLight as MosquitoIconLightSharpDuotone, MosquitoIconRegular as MosquitoIconRegularSharpDuotone, MosquitoIconSolid as MosquitoIconSolidSharpDuotone, MosquitoIconThin as MosquitoIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MosquitoIconLightClassic,
    "regular": MosquitoIconRegularClassic,
    "solid": MosquitoIconSolidClassic,
    "thin": MosquitoIconThinClassic,
  },
  "duotone": {
    "default": MosquitoIconDefaultDuotone,
    "light": MosquitoIconLightDuotone,
    "regular": MosquitoIconRegularDuotone,
    "thin": MosquitoIconThinDuotone,
  },
  "sharp": {
    "light": MosquitoIconLightSharp,
    "regular": MosquitoIconRegularSharp,
    "solid": MosquitoIconSolidSharp,
    "thin": MosquitoIconThinSharp,
  },
  "sharp-duotone": {
    "light": MosquitoIconLightSharpDuotone,
    "regular": MosquitoIconRegularSharpDuotone,
    "solid": MosquitoIconSolidSharpDuotone,
    "thin": MosquitoIconThinSharpDuotone,
  },
};

export const MosquitoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
