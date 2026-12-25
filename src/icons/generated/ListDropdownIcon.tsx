import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListDropdownIconLight as ListDropdownIconLightClassic, ListDropdownIconRegular as ListDropdownIconRegularClassic, ListDropdownIconSolid as ListDropdownIconSolidClassic, ListDropdownIconThin as ListDropdownIconThinClassic } from "../static/classic/l.js";
import { ListDropdownIconDefault as ListDropdownIconDefaultDuotone, ListDropdownIconLight as ListDropdownIconLightDuotone, ListDropdownIconRegular as ListDropdownIconRegularDuotone, ListDropdownIconThin as ListDropdownIconThinDuotone } from "../static/duotone/l.js";
import { ListDropdownIconLight as ListDropdownIconLightSharp, ListDropdownIconRegular as ListDropdownIconRegularSharp, ListDropdownIconSolid as ListDropdownIconSolidSharp, ListDropdownIconThin as ListDropdownIconThinSharp } from "../static/sharp/l.js";
import { ListDropdownIconLight as ListDropdownIconLightSharpDuotone, ListDropdownIconRegular as ListDropdownIconRegularSharpDuotone, ListDropdownIconSolid as ListDropdownIconSolidSharpDuotone, ListDropdownIconThin as ListDropdownIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListDropdownIconLightClassic,
    "regular": ListDropdownIconRegularClassic,
    "solid": ListDropdownIconSolidClassic,
    "thin": ListDropdownIconThinClassic,
  },
  "duotone": {
    "default": ListDropdownIconDefaultDuotone,
    "light": ListDropdownIconLightDuotone,
    "regular": ListDropdownIconRegularDuotone,
    "thin": ListDropdownIconThinDuotone,
  },
  "sharp": {
    "light": ListDropdownIconLightSharp,
    "regular": ListDropdownIconRegularSharp,
    "solid": ListDropdownIconSolidSharp,
    "thin": ListDropdownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListDropdownIconLightSharpDuotone,
    "regular": ListDropdownIconRegularSharpDuotone,
    "solid": ListDropdownIconSolidSharpDuotone,
    "thin": ListDropdownIconThinSharpDuotone,
  },
};

export const ListDropdownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
