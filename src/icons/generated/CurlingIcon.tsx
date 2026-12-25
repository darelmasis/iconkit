import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CurlingIconLight as CurlingIconLightClassic, CurlingIconRegular as CurlingIconRegularClassic, CurlingIconSolid as CurlingIconSolidClassic, CurlingIconThin as CurlingIconThinClassic } from "../static/classic/c.js";
import { CurlingIconDefault as CurlingIconDefaultDuotone, CurlingIconLight as CurlingIconLightDuotone, CurlingIconRegular as CurlingIconRegularDuotone, CurlingIconThin as CurlingIconThinDuotone } from "../static/duotone/c.js";
import { CurlingIconLight as CurlingIconLightSharp, CurlingIconRegular as CurlingIconRegularSharp, CurlingIconSolid as CurlingIconSolidSharp, CurlingIconThin as CurlingIconThinSharp } from "../static/sharp/c.js";
import { CurlingIconLight as CurlingIconLightSharpDuotone, CurlingIconRegular as CurlingIconRegularSharpDuotone, CurlingIconSolid as CurlingIconSolidSharpDuotone, CurlingIconThin as CurlingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CurlingIconLightClassic,
    "regular": CurlingIconRegularClassic,
    "solid": CurlingIconSolidClassic,
    "thin": CurlingIconThinClassic,
  },
  "duotone": {
    "default": CurlingIconDefaultDuotone,
    "light": CurlingIconLightDuotone,
    "regular": CurlingIconRegularDuotone,
    "thin": CurlingIconThinDuotone,
  },
  "sharp": {
    "light": CurlingIconLightSharp,
    "regular": CurlingIconRegularSharp,
    "solid": CurlingIconSolidSharp,
    "thin": CurlingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CurlingIconLightSharpDuotone,
    "regular": CurlingIconRegularSharpDuotone,
    "solid": CurlingIconSolidSharpDuotone,
    "thin": CurlingIconThinSharpDuotone,
  },
};

export const CurlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
