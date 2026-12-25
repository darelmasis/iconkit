import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonToPortalIconLight as PersonToPortalIconLightClassic, PersonToPortalIconRegular as PersonToPortalIconRegularClassic, PersonToPortalIconSolid as PersonToPortalIconSolidClassic, PersonToPortalIconThin as PersonToPortalIconThinClassic } from "../static/classic/p.js";
import { PersonToPortalIconDefault as PersonToPortalIconDefaultDuotone, PersonToPortalIconLight as PersonToPortalIconLightDuotone, PersonToPortalIconRegular as PersonToPortalIconRegularDuotone, PersonToPortalIconThin as PersonToPortalIconThinDuotone } from "../static/duotone/p.js";
import { PersonToPortalIconLight as PersonToPortalIconLightSharp, PersonToPortalIconRegular as PersonToPortalIconRegularSharp, PersonToPortalIconSolid as PersonToPortalIconSolidSharp, PersonToPortalIconThin as PersonToPortalIconThinSharp } from "../static/sharp/p.js";
import { PersonToPortalIconLight as PersonToPortalIconLightSharpDuotone, PersonToPortalIconRegular as PersonToPortalIconRegularSharpDuotone, PersonToPortalIconSolid as PersonToPortalIconSolidSharpDuotone, PersonToPortalIconThin as PersonToPortalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonToPortalIconLightClassic,
    "regular": PersonToPortalIconRegularClassic,
    "solid": PersonToPortalIconSolidClassic,
    "thin": PersonToPortalIconThinClassic,
  },
  "duotone": {
    "default": PersonToPortalIconDefaultDuotone,
    "light": PersonToPortalIconLightDuotone,
    "regular": PersonToPortalIconRegularDuotone,
    "thin": PersonToPortalIconThinDuotone,
  },
  "sharp": {
    "light": PersonToPortalIconLightSharp,
    "regular": PersonToPortalIconRegularSharp,
    "solid": PersonToPortalIconSolidSharp,
    "thin": PersonToPortalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonToPortalIconLightSharpDuotone,
    "regular": PersonToPortalIconRegularSharpDuotone,
    "solid": PersonToPortalIconSolidSharpDuotone,
    "thin": PersonToPortalIconThinSharpDuotone,
  },
};

export const PersonToPortalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
