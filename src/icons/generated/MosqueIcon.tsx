import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MosqueIconLight as MosqueIconLightClassic, MosqueIconRegular as MosqueIconRegularClassic, MosqueIconSolid as MosqueIconSolidClassic, MosqueIconThin as MosqueIconThinClassic } from "../static/classic/m.js";
import { MosqueIconDefault as MosqueIconDefaultDuotone, MosqueIconLight as MosqueIconLightDuotone, MosqueIconRegular as MosqueIconRegularDuotone, MosqueIconThin as MosqueIconThinDuotone } from "../static/duotone/m.js";
import { MosqueIconLight as MosqueIconLightSharp, MosqueIconRegular as MosqueIconRegularSharp, MosqueIconSolid as MosqueIconSolidSharp, MosqueIconThin as MosqueIconThinSharp } from "../static/sharp/m.js";
import { MosqueIconLight as MosqueIconLightSharpDuotone, MosqueIconRegular as MosqueIconRegularSharpDuotone, MosqueIconSolid as MosqueIconSolidSharpDuotone, MosqueIconThin as MosqueIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MosqueIconLightClassic,
    "regular": MosqueIconRegularClassic,
    "solid": MosqueIconSolidClassic,
    "thin": MosqueIconThinClassic,
  },
  "duotone": {
    "default": MosqueIconDefaultDuotone,
    "light": MosqueIconLightDuotone,
    "regular": MosqueIconRegularDuotone,
    "thin": MosqueIconThinDuotone,
  },
  "sharp": {
    "light": MosqueIconLightSharp,
    "regular": MosqueIconRegularSharp,
    "solid": MosqueIconSolidSharp,
    "thin": MosqueIconThinSharp,
  },
  "sharp-duotone": {
    "light": MosqueIconLightSharpDuotone,
    "regular": MosqueIconRegularSharpDuotone,
    "solid": MosqueIconSolidSharpDuotone,
    "thin": MosqueIconThinSharpDuotone,
  },
};

export const MosqueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
