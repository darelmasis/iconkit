import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MaskSnorkelIconLight as MaskSnorkelIconLightClassic, MaskSnorkelIconRegular as MaskSnorkelIconRegularClassic, MaskSnorkelIconSolid as MaskSnorkelIconSolidClassic, MaskSnorkelIconThin as MaskSnorkelIconThinClassic } from "../static/classic/m.js";
import { MaskSnorkelIconDefault as MaskSnorkelIconDefaultDuotone, MaskSnorkelIconLight as MaskSnorkelIconLightDuotone, MaskSnorkelIconRegular as MaskSnorkelIconRegularDuotone, MaskSnorkelIconThin as MaskSnorkelIconThinDuotone } from "../static/duotone/m.js";
import { MaskSnorkelIconLight as MaskSnorkelIconLightSharp, MaskSnorkelIconRegular as MaskSnorkelIconRegularSharp, MaskSnorkelIconSolid as MaskSnorkelIconSolidSharp, MaskSnorkelIconThin as MaskSnorkelIconThinSharp } from "../static/sharp/m.js";
import { MaskSnorkelIconLight as MaskSnorkelIconLightSharpDuotone, MaskSnorkelIconRegular as MaskSnorkelIconRegularSharpDuotone, MaskSnorkelIconSolid as MaskSnorkelIconSolidSharpDuotone, MaskSnorkelIconThin as MaskSnorkelIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MaskSnorkelIconLightClassic,
    "regular": MaskSnorkelIconRegularClassic,
    "solid": MaskSnorkelIconSolidClassic,
    "thin": MaskSnorkelIconThinClassic,
  },
  "duotone": {
    "default": MaskSnorkelIconDefaultDuotone,
    "light": MaskSnorkelIconLightDuotone,
    "regular": MaskSnorkelIconRegularDuotone,
    "thin": MaskSnorkelIconThinDuotone,
  },
  "sharp": {
    "light": MaskSnorkelIconLightSharp,
    "regular": MaskSnorkelIconRegularSharp,
    "solid": MaskSnorkelIconSolidSharp,
    "thin": MaskSnorkelIconThinSharp,
  },
  "sharp-duotone": {
    "light": MaskSnorkelIconLightSharpDuotone,
    "regular": MaskSnorkelIconRegularSharpDuotone,
    "solid": MaskSnorkelIconSolidSharpDuotone,
    "thin": MaskSnorkelIconThinSharpDuotone,
  },
};

export const MaskSnorkelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
